"""Guard the source-first ML foundation curriculum in the materialized public pack."""

from server.content import load_courses


def test_ml_foundations_reviewed_route():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    assert course["content_version"] >= 8
    guide = next(d["body"] for d in course["documents"] if d["id"] == "ml-foundations-guide")
    activities = course["lessons"] + course["practice"]
    banned = ("мини-проверка", "мини-задача", "буквенные диапазоны", "исключить t", "рапорт")
    for activity in activities:
        assert activity["tasks"]
        for task in activity["tasks"]:
            assert task["text"] in guide
        body = activity["body"] + " ".join(task["text"] for task in activity["tasks"])
        assert not any(term in body.lower() for term in banned)
    assert all(task["optional"] for unit in course["practice"] for task in unit["tasks"])
    eda = next(lesson for lesson in course["lessons"] if lesson["id"] == "ml-foundations-adult-eda")
    assert "assignment01_pandas_uci_adult.html" in eda["body"]
    assert len(eda["tasks"]) == 11


def test_ml_foundations_replacement_sources():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    assert course["content_version"] >= 5
    guide = next(d["body"] for d in course["documents"] if d["id"] == "ml-foundations-guide")
    assert "karpov.courses" not in guide.lower()
    sql = [lesson for lesson in course["lessons"] if lesson["module"] == "SQL"]
    assert len(sql) == 8
    assert "sqlbolt.com/lesson/introduction" in sql[0]["body"]
    assert "pgexercises.com/questions/joins/sub.html" in next(lesson for lesson in sql if lesson["id"].endswith("sql-subquery"))["body"]
    math = [unit for unit in course["practice"] if "-math-" in unit["id"]]
    assert len(math) == 6
    assert all(len(unit["tasks"]) == 2 for unit in math)
    assert all(task["optional"] for unit in math for task in unit["tasks"])
    for unit in sql + math:
        assert "karpov.courses" not in unit["body"].lower()
        assert all("karpov.courses" not in task["text"].lower() for task in unit["tasks"])


def test_ml_foundations_route_anchors():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    assert course["content_version"] == 8
    units = {unit["id"]: unit for unit in course["practice"]}
    prefix = "ml-foundations-"
    assert len(course["lessons"]) == 28
    assert len(units) == 8
    assert sum(len(lesson["tasks"]) for lesson in course["lessons"] + course["practice"]) == 83
    assert sum(not t["optional"] for lesson in course["lessons"] for t in lesson["tasks"]) == 57
    assert not any("-mock-" in key for key in units)
    assert not any(unit.get("reuse_task_id") for unit in units.values())
    assert set(units) == {prefix + s for s in ("algo-parentheses", "algo-binary", "math-vectors", "math-norms", "math-derivative", "math-optimization", "math-multivariable", "math-gradient")}
    for suffix in ("algo-parentheses", "algo-binary"):
        assert units[prefix + suffix]["route_after"] == prefix + "py-34"
    assert all(unit["route_after"] == prefix + "adult-eda" for unit in units.values() if "-math-" in unit["id"])
    positions = {lesson["id"]: i for i, lesson in enumerate(course["lessons"])}
    assert positions[prefix + "sql-join"] < positions[prefix + "sql-agg"] < positions[prefix + "sql-group"] < positions[prefix + "sql-subquery"]
    assert list(dict.fromkeys(lesson["module"] for lesson in course["lessons"])) == ["Python", "NumPy и pandas", "SQL", "Статистика", "Git", "EDA"]
    assert len(course["rubric"]) == 5
    assert all("-rubric-v8-" in r["id"] and len(r["levels"]) == 3 for r in course["rubric"])
    assert len(course["skill_scale"]) == 5
    assert all(t["type"] != "assessment" for u in units.values() for t in u["tasks"])
    assert sum(u["minutes"] for u in units.values()) == 600
    assert sum(lesson["minutes"] for lesson in course["lessons"] if any(not t["optional"] for t in lesson["tasks"])) == 2970
