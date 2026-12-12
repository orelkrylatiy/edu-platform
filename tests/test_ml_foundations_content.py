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
