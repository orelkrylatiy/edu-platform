from fastapi.testclient import TestClient
import pytest

from server import app as module
from server import content as content_module
from server.store import Store


def tracked_course(course_id, stage_number, prerequisite, task_ids, *, optional_practice=False):
    lessons = [
        {
            "id": f"{course_id}-lesson",
            "title": f"{course_id} lesson",
            "module": "Core",
            "minutes": 30,
            "body": "Course body",
            "tasks": [
                {"id": task_id, "text": "Complete this task", "optional": False}
                for task_id in task_ids
            ],
        }
    ]
    course = {
        "id": course_id,
        "title": course_id,
        "skills": ["ML"],
        "lessons": lessons,
        "track_id": "ml-engineer",
        "stage_number": stage_number,
        "stage_title": f"Stage {stage_number}",
        "requires_course": prerequisite,
    }
    if optional_practice:
        course["practice"] = [
            {
                "id": f"{course_id}-optional",
                "title": "Optional practice",
                "module": "Extension",
                "minutes": 10,
                "body": "Optional",
                "tasks": [
                    {"id": f"{course_id}-optional-task", "text": "Optional task", "optional": True}
                ],
            }
        ]
    return course


def test_track_metadata_requires_complete_and_sequential_chain():
    first = tracked_course("stage-one", 1, None, ["one-task"])
    second = tracked_course("stage-two", 2, "stage-one", ["two-task"])
    content_module.validate_course(first, set())
    content_module.validate_course(second, set())
    content_module.validate_track_courses([second, first])

    with pytest.raises(ValueError, match="positive integer"):
        content_module.validate_course({**first, "stage_number": True}, set())
    with pytest.raises(ValueError, match="requires"):
        content_module.validate_course({k: v for k, v in first.items() if k != "stage_title"}, set())
    with pytest.raises(ValueError, match="missing stage"):
        content_module.validate_track_courses([first, tracked_course("stage-three", 3, "stage-two", ["three-task"])])
    with pytest.raises(ValueError, match="must require"):
        content_module.validate_track_courses([first, {**second, "requires_course": "wrong-course"}])
    untracked_classical = {
        "id": "ml-classical",
        "track_id": "another-track",
        "stage_number": 1,
        "stage_title": "Wrong track",
        "requires_course": None,
    }
    with pytest.raises(ValueError, match="must declare track_id"):
        content_module.validate_track_courses([first, untracked_classical])


def test_server_stage_unlock_hides_content_until_enrolled_and_is_monotonic(monkeypatch, tmp_path):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    test_store = Store(tmp_path / "db.sqlite")
    monkeypatch.setattr(module, "store", test_store)

    stage1 = tracked_course(
        "ml-foundations", 1, None, ["foundation-task-1", "foundation-task-2"],
        optional_practice=True,
    )
    stage2 = tracked_course("ml-classical", 2, "ml-foundations", ["classical-task"])
    stage3 = tracked_course("ml-engineering", 3, "ml-classical", ["engineering-task"])
    # Deliberately reverse the file order: prerequisite evaluation must use stage numbers.
    monkeypatch.setattr(module, "load_courses", lambda public_only=False: [stage3, stage2, stage1])

    client = TestClient(module.app)
    auth = ("learner", "test-password")
    headers = {"X-Workspace": "1"}

    public_catalog = client.get("/api/catalog")
    assert public_catalog.status_code == 200
    assert [item["id"] for item in public_catalog.json()] == ["ml-foundations"]
    assert "classical-task" not in public_catalog.text

    started_stage1 = client.post(
        "/api/enrollments/ml-foundations", auth=auth, headers=headers
    )
    assert started_stage1.status_code == 200
    initial_content = client.get("/api/content", auth=auth)
    assert initial_content.status_code == 200
    assert [item["id"] for item in initial_content.json()] == ["ml-foundations"]

    locked_enrollment = client.post(
        "/api/enrollments/ml-classical", auth=auth, headers=headers
    )
    assert locked_enrollment.status_code == 409
    assert locked_enrollment.json()["detail"]["code"] == "course_locked"

    precompletion = client.put(
        "/api/state/task/classical-task", auth=auth, headers=headers, json={"value": True}
    )
    assert precompletion.status_code == 404
    locked_chat = client.post(
        "/api/chat",
        auth=auth,
        headers=headers,
        json={"course_id": "ml-classical", "lesson_id": "ml-classical-lesson", "text": "Help"},
    )
    assert locked_chat.status_code == 404
    assert {item["id"] for item in client.get("/api/catalog", auth=auth).json()} == {
        "ml-foundations"
    }

    for task_id in ["foundation-task-1", "foundation-task-2"]:
        response = client.put(
            f"/api/state/task/{task_id}", auth=auth, headers=headers, json={"value": True}
        )
        assert response.status_code == 200

    # Optional practice is still incomplete and does not block the next stage.
    catalog = client.get("/api/catalog", auth=auth)
    assert catalog.status_code == 200
    catalog_by_id = {item["id"]: item for item in catalog.json()}
    assert set(catalog_by_id) == {"ml-foundations", "ml-classical"}
    assert catalog_by_id["ml-classical"]["preview"] == []
    assert "classical-task" not in catalog.text
    assert client.get("/api/enrollments", auth=auth).json() == ["ml-foundations"]

    # Unlocked is not enrolled: full Stage 2 content is still withheld.
    assert [item["id"] for item in client.get("/api/content", auth=auth).json()] == [
        "ml-foundations"
    ]
    assert client.put(
        "/api/state/task/classical-task", auth=auth, headers=headers, json={"value": True}
    ).status_code == 404

    started = client.post("/api/enrollments/ml-classical", auth=auth, headers=headers)
    assert started.status_code == 200
    enrolled_content = client.get("/api/content", auth=auth)
    assert [item["id"] for item in enrolled_content.json()] == [
        "ml-classical", "ml-foundations"
    ]

    assert client.post(
        "/api/enrollments/ml-engineering", auth=auth, headers=headers
    ).status_code == 409
    assert client.put(
        "/api/state/task/engineering-task", auth=auth, headers=headers, json={"value": True}
    ).status_code == 404

    assert client.put(
        "/api/state/task/classical-task", auth=auth, headers=headers, json={"value": True}
    ).status_code == 200
    stage3_catalog = client.get("/api/catalog", auth=auth)
    assert "ml-engineering" in {item["id"] for item in stage3_catalog.json()}

    assert client.put(
        "/api/state/task/engineering-task", auth=auth, headers=headers, json={"value": True}
    ).status_code == 404
    assert client.post(
        "/api/enrollments/ml-engineering", auth=auth, headers=headers
    ).status_code == 200
    assert client.put(
        "/api/state/task/engineering-task", auth=auth, headers=headers, json={"value": True}
    ).status_code == 200

    # Unlock snapshots are monotonic; unchecking an old prerequisite does not
    # revoke a stage that was already granted.
    assert client.put(
        "/api/state/task/foundation-task-1", auth=auth, headers=headers, json={"value": False}
    ).status_code == 200
    assert test_store.course_unlocked(1, "ml-classical")
    assert test_store.course_unlocked(1, "ml-engineering")
    assert {item["id"] for item in client.get("/api/content", auth=auth).json()} == {
        "ml-foundations", "ml-classical", "ml-engineering"
    }

def test_stage_one_does_not_replace_existing_standalone_enrollment(monkeypatch, tmp_path):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    test_store = Store(tmp_path / "db.sqlite")
    monkeypatch.setattr(module, "store", test_store)
    stage1 = tracked_course("ml-foundations", 1, None, ["foundation-task"])
    legacy = {
        "id": "legacy-course",
        "title": "Legacy course",
        "skills": [],
        "lessons": [
            {
                "id": "legacy-lesson",
                "title": "Legacy lesson",
                "module": "General",
                "minutes": 10,
                "body": "Legacy content",
                "tasks": [{"id": "legacy-task", "text": "Task", "optional": False}],
            }
        ],
    }
    monkeypatch.setattr(module, "load_courses", lambda public_only=False: [legacy, stage1])

    owner = test_store.owner()
    test_store.enroll(owner["id"], "legacy-course")
    client = TestClient(module.app)
    response = client.get("/api/enrollments", auth=("learner", "test-password"))
    assert response.status_code == 200
    assert set(response.json()) == {"legacy-course"}
    legacy_task = client.put(
        "/api/state/task/legacy-task",
        auth=("learner", "test-password"),
        headers={"X-Workspace": "1"},
        json={"value": True},
    )
    assert legacy_task.status_code == 200
    assert not test_store.enrolled(owner["id"], "ml-foundations")
