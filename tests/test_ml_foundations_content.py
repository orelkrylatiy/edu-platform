"""Guard the source-first ML foundation curriculum in the materialized public pack."""

from server.content import load_courses


def test_ml_foundations_reviewed_route():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    assert course["content_version"] >= 4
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
    assert "pgexercises.com/questions/joins/sub.html" in sql[5]["body"]
    math = [unit for unit in course["practice"] if "-math-" in unit["id"]]
    assert len(math) == 6
    assert all(len(unit["tasks"]) == 2 for unit in math)
    assert all(task["optional"] for unit in math for task in unit["tasks"])
    for unit in sql + math:
        assert "karpov.courses" not in unit["body"].lower()
        assert all("karpov.courses" not in task["text"].lower() for task in unit["tasks"])
