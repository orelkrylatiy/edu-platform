import json

import pytest

from server import content


def test_unrelated_course_needs_no_application_changes(tmp_path, monkeypatch):
    folder = tmp_path / "content/courses"
    folder.mkdir(parents=True)
    task = {"id": "music-task", "text": "Practice a scale", "type": "practice", "optional": False}
    lesson = {
        "id": "music-lesson",
        "title": "Scales",
        "module": "Music",
        "minutes": 20,
        "body": "See [[Reference]]",
        "tasks": [task],
    }
    course = {
        "id": "music",
        "title": "Music",
        "skills": ["Ear training"],
        "lessons": [lesson],
        "practice": [
            {
                "id": "music-practice",
                "title": "Listen",
                "module": "Music",
                "minutes": 10,
                "body": "Listen",
                "tasks": [{**task, "id": "music-practice-task"}],
            }
        ],
        "documents": [{"id": "music-ref", "title": "Reference", "body": "# Notes"}],
        "rubric": [{"id": "music-rubric", "title": "Pitch", "max": 2}],
    }
    (folder / "music.json").write_text(json.dumps(course), encoding="utf-8")
    monkeypatch.setattr(content, "ROOT", tmp_path)
    assert content.load_courses() == [course]



def test_practice_route_validation():
    lesson = {"id": "l", "title": "Lesson", "tasks": [{"id": "t", "text": "Task", "optional": False}]}
    unit = {"id": "p", "title": "Practice", "route_after": "l", "reuse_task_id": "t", "tasks": [{"id": "pt", "text": "Practice", "optional": True}]}
    course = {"id": "course", "title": "Course", "skills": [], "lessons": [lesson], "practice": [unit]}
    content.validate_course(course, set())
    with pytest.raises(ValueError, match="route_after"):
        content.validate_course({**course, "practice": [{**unit, "route_after": "missing"}]}, set())
    with pytest.raises(ValueError, match="reuse_task_id"):
        content.validate_course({**course, "practice": [{**unit, "reuse_task_id": "missing"}]}, set())
    with pytest.raises(ValueError, match="must be optional"):
        content.validate_course({**course, "practice": [{**unit, "tasks": [{**unit["tasks"][0], "optional": False}]}]}, set())


def test_optional_rubric_and_skill_scale_validation():
    lesson = {"id": "l", "title": "Lesson", "tasks": [{"id": "t", "text": "Task", "optional": False}]}
    course = {"id": "course", "title": "Course", "skills": [], "lessons": [lesson],
              "skill_scale": ["0", "1", "2", "3", "4"],
              "rubric": [{"id": "r", "title": "Evidence", "max": 2, "levels": ["none", "partial", "complete"]}]}
    content.validate_course(course, set())
    with pytest.raises(ValueError, match="skill_scale"):
        content.validate_course({**course, "skill_scale": ["only one"]}, set())
    with pytest.raises(ValueError, match="rubric levels"):
        content.validate_course({**course, "rubric": [{**course["rubric"][0], "levels": ["", "partial", "complete"]}]}, set())
