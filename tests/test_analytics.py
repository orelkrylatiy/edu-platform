from server.store import Store


def test_task_dates_idempotent_and_isolated(tmp_path, monkeypatch):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    store = Store(tmp_path / "analytics.sqlite")
    owner = store.owner()["id"]
    other = store.create_user("other", "other-long-password")["id"]
    first = store.put("task", "a", True, user_id=owner)
    assert first
    assert store.put("task", "a", True, user_id=owner) == first
    assert store.all(user_id=owner)[0]["completed_at"] == first
    assert store.all(user_id=other) == []
    store.put("task", "a", False, user_id=owner)
    assert "completed_at" not in store.all(user_id=owner)[0]


def test_shared_ai_quota(tmp_path, monkeypatch):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    store = Store(tmp_path / "analytics.sqlite")
    owner = store.owner()["id"]
    other = store.create_user("other", "other-long-password")["id"]
    assert store.charge_ai(owner, 5, 1)
    assert not store.charge_ai(other, 5, 1)
    store.refund_ai(owner)
    assert store.charge_ai(other, 5, 1)


def test_insights_uses_only_own_aggregate_data(tmp_path, monkeypatch):
    from fastapi.testclient import TestClient
    from server import app as module

    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    monkeypatch.setenv("WORKSPACE_USER", "learner")
    monkeypatch.setenv("WORKSPACE_COOKIE_SECURE", "0")
    monkeypatch.setattr(module, "store", Store(tmp_path / "insights.sqlite"))
    client = TestClient(module.app)
    assert client.post("/api/insights", headers={"X-Workspace": "1"}, json={"course_id": "system-analyst"}).status_code == 401
    login = client.post("/api/auth/login", headers={"X-Workspace": "1"}, json={"username": "learner", "password": "test-password"})
    assert login.status_code == 200
    user_id = module.store.owner()["id"]
    module.store.put("note", "sa-01", "COURSE-NOTE-SHOULD-BE-SENT", user_id=user_id)
    module.store.put("note", "another-course:private", "PRIVATE-NOTE-SHOULD-NOT-BE-SENT", user_id=user_id)
    from server.content import load_courses
    import json
    course = next(c for c in load_courses(public_only=True) if c["id"] == "system-analyst")
    first_task = next(task for lesson in course["lessons"] for task in lesson["tasks"])
    module.store.put("answer", first_task["id"], "I solved this by grouping the records and checking edge cases.", user_id=user_id)

    criterion = course["rubric"][0]["id"]
    module.store.put("rubric", criterion, 2, user_id=user_id)
    module.store.put("rubric", course["id"] + ":" + criterion, 0, user_id=user_id)

    calls = []
    def fake(provider, messages):
        calls.append(messages)
        payload = json.loads(messages[1]["content"])
        assert payload["rubric"][0]["score"] == 0
        assert "required_tasks" in payload
        assert "COURSE-NOTE-SHOULD-BE-SENT" in messages[1]["content"]
        assert "I solved this by grouping" in messages[1]["content"]
        assert "PRIVATE-NOTE-SHOULD-NOT-BE-SENT" not in messages[1]["content"]
        assert "depth" in messages[0]["content"]
        return "Evidence-based insight", provider

    monkeypatch.setattr(module, "generate", fake)
    response = client.post("/api/insights", headers={"X-Workspace": "1"}, json={"course_id": "system-analyst"})
    assert response.status_code == 200
    assert response.json()["analysis"] == "Evidence-based insight"
    # A fresh result is served from SQLite without a second provider call or quota charge.
    cached = client.post("/api/insights", headers={"X-Workspace": "1"}, json={"course_id": "system-analyst"})
    assert cached.status_code == 200
    assert cached.json()["analysis_version"] == 2
    assert len(calls) == 1
    assert client.post("/api/insights", headers={"X-Workspace": "1"}, json={"course_id": "unknown"}).status_code == 404
