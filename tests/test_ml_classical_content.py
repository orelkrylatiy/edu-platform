"""Contract and real enrollment progression for the published Classical ML route."""
from fastapi.testclient import TestClient

from server import app as module
from server.content import load_courses
from server.store import Store


def test_classical_ml_manifest():
    courses = {c["id"]: c for c in load_courses(public_only=True)}
    first, second = courses["ml-foundations"], courses["ml-classical"]
    assert second["track_id"] == first["track_id"] == "ml-engineer"
    assert second["requires_course"] == first["id"]
    assert second["stage_number"] == 2
    lessons = second["lessons"]
    assert len(lessons) == 42
    assert len({lesson["module"] for lesson in lessons}) == 10
    assert sum(lesson["minutes"] for lesson in lessons) == 6000
    tasks = [task for lesson in lessons for task in lesson["tasks"]]
    assert sum(not task["optional"] for task in tasks) == 79
    assert [task["id"] for task in tasks if task["optional"]] == ["ml-classical-0-2-diagnostic"]
    assert [task["id"] for task in tasks if task["type"] == "assessment"] == [
        "ml-classical-4-6-review", "ml-classical-7-5-review", "ml-classical-9-6-review",
    ]
    guide = next(d["body"] for d in second["documents"] if d["id"] == "ml-classical-guide")
    assert all(task["text"] in guide for task in tasks)
    assert len(second["rubric"]) == 5
    assert not second["reviewed"]  # Independent human review is not inferred from self-checks.
    assert "ml-engineering" not in courses


def test_real_stage2_unlock_requires_all_stage1_mandatory_tasks(monkeypatch, tmp_path):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    monkeypatch.setattr(module, "store", Store(tmp_path / "db.sqlite"))
    first = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    required = [task["id"] for lesson in first["lessons"] for task in lesson["tasks"]
                if not task["optional"]]
    assert len(required) == 81
    client = TestClient(module.app)
    auth = ("learner", "test-password")
    headers = {"X-Workspace": "1"}
    assert "ml-classical" not in {c["id"] for c in client.get("/api/catalog").json()}
    assert client.post("/api/enrollments/ml-foundations", auth=auth, headers=headers).status_code == 200
    for task in required[:-1]:
        assert client.put(f"/api/state/task/{task}", auth=auth, headers=headers,
                          json={"value": True}).status_code == 200
    assert client.post("/api/enrollments/ml-classical", auth=auth, headers=headers).status_code == 409
    assert client.put("/api/state/task/ml-classical-0-1-read", auth=auth, headers=headers,
                      json={"value": True}).status_code == 404
    assert client.put(f"/api/state/task/{required[-1]}", auth=auth, headers=headers,
                      json={"value": True}).status_code == 200
    visible = {c["id"]: c for c in client.get("/api/catalog", auth=auth).json()}
    assert visible["ml-classical"]["lessons"] == 42
    assert visible["ml-classical"]["preview"] == []
    assert "ml-classical" not in {c["id"] for c in client.get("/api/content", auth=auth).json()}
    assert client.post("/api/enrollments/ml-classical", auth=auth, headers=headers).status_code == 200
    full = {c["id"]: c for c in client.get("/api/content", auth=auth).json()}
    assert len(full["ml-classical"]["lessons"]) == 42
    assert "ml-foundations" in full
    assert client.put("/api/state/task/ml-classical-0-1-read", auth=auth, headers=headers,
                      json={"value": True}).status_code == 200
