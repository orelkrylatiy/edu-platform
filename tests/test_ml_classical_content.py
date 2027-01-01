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
    assert sum(not task["optional"] for task in tasks) == 84
    assert [task["id"] for task in tasks if task["optional"]] == ["ml-classical-0-2-diagnostic-original-v8"]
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
    assert len(required) == 81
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


def test_classical_ml_independent_practice():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    assert course["content_version"] == 9
    lessons = {lesson["id"]: lesson for lesson in course["lessons"]}
    all_tasks = [task for lesson in lessons.values() for task in lesson["tasks"]]
    tasks = {task["id"]: task for task in all_tasks}
    assert len(tasks) == len(all_tasks) == 85
    assert len({*lessons, *tasks}) == len(lessons) + len(tasks)
    reading = [task for task in all_tasks if task["type"] == "theory"]
    assert len(reading) == 39
    for task in reading:
        source = task["provenance"]
        assert source["kind"] == "assigned_reading"
        assert source["scope"] and source["sources"]
        assert all(item["label"] and item["url"].startswith("https://")
                   and item["url"] in task["text"] for item in source["sources"])
    practice = [task for task in all_tasks if task["type"] == "practice"]
    assert len(practice) == 43
    counts = {}
    for task in practice:
        source = task["provenance"]
        kind = source["kind"]
        counts[kind] = counts.get(kind, 0) + 1
        assert source["label"] and source["scope"]
        assert not task["text"].startswith(("Воспроизведи", "Выполни авторскую лабораторную"))
        assert "Выполни ячейки автора" not in task["text"]
        if kind == "project":
            assert source["url"].startswith("https://archive.ics.uci.edu/")
            assert "solution_url" not in source
        else:
            assert kind == "exercise"
            assert source["url"].startswith("https://")
            if "solution_url" in source:
                assert source["solution_url"].startswith("https://")
            assert source["url"] in task["text"]
            assert source["scope"] in task["text"]
    assert counts == {"exercise": 26, "project": 17}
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
    assert mixed["minutes"] == 150 and german["minutes"] == 270
    weighting = next(task for task in german["tasks"] if task["id"] == "ml-classical-3-4-imbalance-v3")
    assert not weighting["optional"]
    assert all(term in weighting["text"] for term in ("class_weight='balanced'", "validation", "FP+5*FN"))
    assert "ml-classical-3-4-apply-v6" in {task["id"] for task in german["tasks"]}
    guide = course["documents"][0]["body"]
    assert guide.index("### 3.4.") < guide.index("### 3.5.") < guide.index("### 5.4.")


def test_connected_experiments_and_source_policy():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    lessons = {lesson["id"].removeprefix("ml-classical-"): lesson for lesson in course["lessons"]}
    def assignment(key):
        return next(t for t in lessons[key]["tasks"] if t["type"] == "practice")

    assert "scikit-learn.org/stable/" not in str(course)
    assert "scikit-learn.org/1.6/" not in str(course)
    assert "scikit-learn 1.10.0" in lessons["0-1"]["body"]
    assert "alpha = 1/C" in lessons["3-3"]["body"]
    assert "Правила источников" in course["documents"][0]["body"]
    assert "ubc-mds.github.io" in assignment("6-1")["provenance"]["url"]
    assert "german.ipynb" in assignment("3-4")["text"]
    assert "Lab 7" in assignment("4-2")["provenance"]["scope"]
    assert "Questions 4–5" in assignment("7-2")["provenance"]["scope"]
    assert "Adult train" in assignment("7-4")["text"]
    assert "Question 11" in assignment("7-3")["provenance"]["scope"]
    assert any("eval_set" in task["text"] for task in lessons["7-4"]["tasks"])
    assert "Lab 6" in assignment("8-1")["provenance"]["scope"]
    assert "labs.acme.byu.edu" in assignment("8-2")["provenance"]["url"]
    assert "PCA(n_components=10)" in lessons["8-3"]["body"]
    assert "train" in assignment("8-3")["text"]


def test_replaced_practice_sources_and_ids():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    replacements = {
        "0-2": "cs.hmc.edu",
        "1-2": "oballinger.github.io", "2-2": "seuml.github.io", "2-3": "dbdmg.polito.it",
        "2-4": "chrisw09.github.io", "3-1": "stat154.berkeley.edu",
        "3-2": "stat154.berkeley.edu", "3-3": "medford.chbe.gatech.edu",
        "4-4": "inria.github.io",
    }
    seen = set()
    for lesson in course["lessons"]:
        for task in lesson["tasks"]:
            if task["type"] != "practice" or task["provenance"]["kind"] != "exercise":
                continue
            source = task["provenance"]
            key = (source["url"], source["scope"])
            assert key not in seen
            seen.add(key)
            suffix = lesson["id"].removeprefix("ml-classical-")
            if suffix in replacements:
                version = 8 if suffix not in {"2-3", "4-4"} else 7
                assert task["id"].endswith(f"-original-v{version}")
                assert replacements[suffix] in source["url"]
    assert len(seen) == 26


def test_skill_matched_replacements():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    lessons = {lesson["id"].removeprefix("ml-classical-"): lesson for lesson in course["lessons"]}
    expected = {
        "1-2": ("oballinger.github.io/BASC0005/", "Part 3.3: Main exercise: predict gear type from size and behaviour, пункты 1–3", "DummyClassifier"),
        "0-2": ("cs.hmc.edu/", "§1.1(a), §1.2(a)(i–ii), §1.2(b)(i–ii), §1.3(a)(i–iii, v)", "градиенты"),
        "2-2": ("seuml.github.io/", "Task 1: Linear Regression; Task 4 — только сравнение Linear Regression", "полный градиентный спуск"),
        "3-1": ("stat154.berkeley.edu/", "Setup (TODO 0.1); Part 1: Zero-one loss vs. proxy losses (TODO 1.1–1.5)", "logistic loss"),
        "3-2": ("stat154.berkeley.edu/", "Part 3: Thresholds and costs (TODO 3.1–3.4)", "out-of-fold"),
        "3-3": ("medford.chbe.gatech.edu/", "Setup; A2 (Exercise 2), A3 (Exercise 3), Exercise 4, пункт 4: Report the scaling penalty", "стандартизированных"),
        "2-4": ("chapter_06_lab.html", "Exercise 6.6 — CV Ridge and Lasso on Hitters [Python]", "Pipeline"),
    }
    for key, (url, scope, objective) in expected.items():
        lesson = lessons[key]
        task = next(t for t in lesson["tasks"] if t["type"] == "practice")
        assert url in task["provenance"]["url"]
        assert task["provenance"]["scope"] == scope
        assert objective in lesson["body"]
        assert task["text"] in course["documents"][0]["body"]


def test_exercises_without_public_solution_are_valid():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    lessons = {lesson["id"].removeprefix("ml-classical-"): lesson for lesson in course["lessons"]}
    for key in ("0-2", "1-2", "2-2", "3-1", "3-2", "6-1", "7-2", "7-3", "8-2"):
        task = next(t for t in lessons[key]["tasks"] if t["type"] == "practice")
        assert task["provenance"]["kind"] == "exercise"
        assert "solution_url" not in task["provenance"]
        assert task["provenance"]["url"] in task["text"]


def test_v9_environment_instruction_and_original_practice():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-classical")
    lessons = {lesson["id"].removeprefix("ml-classical-"): lesson for lesson in course["lessons"]}
    env = lessons["0-1"]["tasks"]
    assert all(t["type"] == "theory" for t in env)
    assert any("yyahn.com" in t["text"] for t in env)
    for key in ("6-1", "4-3", "7-2", "7-3", "8-2"):
        exercise = next(t for t in lessons[key]["tasks"] if t["type"] == "practice")
        assert exercise["provenance"]["kind"] == "exercise"
        assert exercise["id"].endswith("-v9")
    assert all(t["type"] == "theory" for t in lessons["4-5"]["tasks"])
