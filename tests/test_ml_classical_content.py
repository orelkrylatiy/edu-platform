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
    assert sum(not task["optional"] for task in tasks) == 80
    assert [task["id"] for task in tasks if task["optional"]] == ["ml-classical-0-2-diagnostic-v4"]
    assert [task["id"] for task in tasks if task["type"] == "assessment"] == [
        "ml-classical-4-6-review", "ml-classical-7-5-review", "ml-classical-9-6-review",
    ]
    guide = next(d["body"] for d in second["documents"] if d["id"] == "ml-classical-guide")
    assert all(task["text"] in guide for task in tasks)
    assert len(second["rubric"]) == 5
    assert not second["reviewed"]  # Independent human review is not inferred from self-checks.
    assert "ml-engineering" not in courses


def test_real_stage2_early_enrollment_preserves_stage1_progress(monkeypatch, tmp_path):
    monkeypatch.setenv("WORKSPACE_PASSWORD", "test-password")
    monkeypatch.setattr(module, "store", Store(tmp_path / "db.sqlite"))
    first = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    required = [task["id"] for lesson in first["lessons"] for task in lesson["tasks"]
                if not task["optional"]]
    assert len(required) == 82
    client = TestClient(module.app)
    auth = ("learner", "test-password")
    headers = {"X-Workspace": "1"}
    assert "ml-classical" not in {c["id"] for c in client.get("/api/catalog").json()}
    assert client.post("/api/enrollments/ml-foundations", auth=auth, headers=headers).status_code == 200
    # Catalog access is not enrollment and does not permit writing tasks.
    assert client.put("/api/state/task/ml-classical-0-1-read", auth=auth, headers=headers,
                      json={"value": True}).status_code == 404
    assert client.put(f"/api/state/task/{required[0]}", auth=auth, headers=headers,
                      json={"value": True}).status_code == 200
    visible = {c["id"]: c for c in client.get("/api/catalog", auth=auth).json()}
    assert visible["ml-classical"]["lessons"] == 42
    assert visible["ml-classical"]["preview"] == []
    assert "ml-classical" not in {c["id"] for c in client.get("/api/content", auth=auth).json()}
    assert client.post("/api/enrollments/ml-classical", auth=auth, headers=headers).status_code == 200
    full = {c["id"]: c for c in client.get("/api/content", auth=auth).json()}
    assert len(full["ml-classical"]["lessons"]) == 42
    assert "ml-foundations" in full
    assert module.store.get("task", required[0], False, user_id=1) is True
    assert module.store.get("task", required[-1], False, user_id=1) is False
    assert client.put("/api/state/task/ml-classical-0-1-read", auth=auth, headers=headers,
                      json={"value": True}).status_code == 200


def test_classical_ml_source_first_revision():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    assert course["content_version"] == 5
    lessons = {lesson["id"]: lesson for lesson in course["lessons"]}
    all_tasks = [task for lesson in lessons.values() for task in lesson["tasks"]]
    tasks = {task["id"]: task for task in all_tasks}
    assert len(tasks) == len(all_tasks) == 81
    reading = [task for task in all_tasks if task["type"] == "theory"]
    assert len(reading) == 38
    for task in reading:
        source = task["provenance"]
        assert source["kind"] == "assigned_reading"
        assert source["scope"] and source["sources"]
        assert all(item["label"] and item["url"].startswith("https://")
                   and item["url"] in task["text"] for item in source["sources"])
    for lesson in lessons.values():
        practical = [t for t in lesson["tasks"] if t["type"] == "practice"]
        if practical and all(
            t["provenance"]["kind"] != "project" for t in practical
        ):
            assert "## Маршрут" in lesson["body"]
            assert "## Подход" not in lesson["body"]
    practice = [task for task in all_tasks if task["type"] == "practice"]
    assert len(practice) == 40
    counts = {}
    for task in practice:
        source = task["provenance"]
        kind = source["kind"]
        counts[kind] = counts.get(kind, 0) + 1
        assert source["label"] and source["scope"]
        assert source["url"].startswith("https://")
        if kind == "project":
            assert source["url"].startswith("https://archive.ics.uci.edu/")
            assert "solution_url" not in source
        else:
            assert source["solution_url"].startswith("https://")
            assert source["url"] in task["text"]
            assert source["scope"] in task["text"]
    assert counts == {"exercise": 16, "author_lab": 6, "author_example": 6, "project": 12}
    for key in tasks:
        if key.endswith("-v4"):
            assert key.removesuffix("-v4") not in tasks
            assert key.removesuffix("-v4") + "-v2" not in tasks
    early = lessons["ml-classical-1-3"]
    assert all(term in early["body"] for term in ("Pipeline", "CV", "bias–variance"))


def test_classical_ml_prerequisite_order_and_weighting():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    lessons = {lesson["id"]: lesson for lesson in course["lessons"]}
    order = list(lessons)
    assert order.index("ml-classical-6-1") < order.index("ml-classical-3-4")
    assert order.index("ml-classical-3-4") < order.index("ml-classical-5-4")
    mixed = lessons["ml-classical-6-1"]
    german = lessons["ml-classical-3-4"]
    assert mixed["title"].startswith("3.4.") and mixed["module"] == german["module"]
    assert german["title"].startswith("3.5.")
    assert mixed["minutes"] == 150 and german["minutes"] == 210
    weighting = next(task for task in german["tasks"] if task["id"] == "ml-classical-3-4-imbalance-v3")
    assert not weighting["optional"]
    assert all(term in weighting["text"] for term in ("class_weight='balanced'", "validation", "FP+5*FN"))
    assert "ml-classical-3-4-apply" in {task["id"] for task in german["tasks"]}
    guide = course["documents"][0]["body"]
    assert guide.index("### 3.4.") < guide.index("### 3.5.") < guide.index("### 5.4.")


def test_setup_and_source_policy():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    setup = course["lessons"][0]
    assert "00_setup.ipynb" not in str(course)
    assert "make_regression(n_samples=80" not in str(course)
    assert "scikit-learn.org/stable/" not in str(course)
    assert "Правила источников" in course["documents"][0]["body"]
    assert setup["tasks"][1]["provenance"]["kind"] == "author_example"


def test_retired_custom_diagnostics_and_baseline_do_not_reappear():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    guide = course["documents"][0]["body"]
    for marker in ("Вектор [1,2]", "Сначала зарезервируй 20%", "75/25 с seed 42", "population variance [1,2,3]", "00_setup.ipynb"):
        assert marker not in str(course)
    lessons = {lesson["id"]: lesson for lesson in course["lessons"]}
    diagnostic = lessons["ml-classical-0-2"]["tasks"][0]
    assert diagnostic["optional"] and diagnostic["provenance"]["kind"] == "author_lab"
    baseline = lessons["ml-classical-1-2"]["tasks"][1]
    assert baseline["provenance"]["kind"] == "exercise"
    for lesson in lessons.values():
        for task in lesson["tasks"]:
            assert task["text"] in guide
            if task["type"] == "practice" and task["provenance"]["kind"] != "project":
                assert task["text"].startswith(("Реши оригинальное задание", "Выполни авторскую лабораторную", "Воспроизведи авторский пример"))
                assert "## Подход" not in lesson["body"]
