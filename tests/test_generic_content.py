import json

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
