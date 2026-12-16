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

    from server.content import load_courses
    import json

    module.store.put(
        "note",
        "system-analyst",
        json.dumps({"title": "Current course note", "body": "CURRENT-COURSE-NOTE"}),
        user_id=user_id,
    )
    module.store.put(
        "note",
        "frontend-engineering",
        json.dumps({"title": "Other course note", "body": "OTHER-COURSE-PRIVATE-NOTE"}),
        user_id=user_id,
    )

    course = next(c for c in load_courses(public_only=True) if c["id"] == "system-analyst")
    criterion = course["rubric"][0]["id"]
    module.store.put("rubric", criterion, 2, user_id=user_id)
    module.store.put("rubric", course["id"] + ":" + criterion, 0, user_id=user_id)

    def fake(provider, messages):
        payload = json.loads(messages[1]["content"])
        assert payload["rubric"][0]["score"] == 0
        assert "required_tasks" in payload
        assert {
            "title": "Current course note",
            "text": "CURRENT-COURSE-NOTE",
        } in payload["learner_notes"]
        assert not any(
            "OTHER-COURSE-PRIVATE-NOTE" in note["text"]
            for note in payload["learner_notes"]
        )
        return "Aggregate insight", provider

    monkeypatch.setattr(module, "generate", fake)
    response = client.post("/api/insights", headers={"X-Workspace": "1"}, json={"course_id": "system-analyst"})
    assert response.status_code == 200
    assert response.json()["analysis"] == "Aggregate insight"
    assert client.post("/api/insights", headers={"X-Workspace": "1"}, json={"course_id": "unknown"}).status_code == 404
