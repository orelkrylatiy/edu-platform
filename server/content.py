"""Course catalog and source validation for the public and private learning packs."""

import json
from pathlib import Path

from .course_import import SOURCES, build_course

ROOT = Path(__file__).resolve().parents[1]
# Special importers are opt-in content adapters, not course-name checks.
SOURCE_ADAPTERS = {"system-analyst-v1": (build_course, lambda: (SOURCES / "roadmap.md").exists())}


TRACK_FIELDS = {"track_id", "stage_number", "stage_title", "requires_course"}


def validate_course(course: dict, seen: set[str]) -> None:
    required = {"id", "title", "skills", "lessons"}
    if (
        not required.issubset(course)
        or not course["title"]
        or not isinstance(course["skills"], list)
    ):
        raise ValueError("Invalid course manifest")
    if not isinstance(course["lessons"], list) or not course["lessons"]:
        raise ValueError("Course needs lessons")
    track_fields = TRACK_FIELDS.intersection(course)
    if track_fields and track_fields != TRACK_FIELDS:
        raise ValueError("Track metadata requires track_id, stage_number, stage_title and requires_course")
    if track_fields:
        if not isinstance(course["track_id"], str) or not course["track_id"].strip():
            raise ValueError("Invalid track_id")
        if type(course["stage_number"]) is not int or course["stage_number"] < 1:
            raise ValueError("stage_number must be a positive integer")
        if not isinstance(course["stage_title"], str) or not course["stage_title"].strip():
            raise ValueError("Invalid stage_title")
        prerequisite = course["requires_course"]
        if course["stage_number"] == 1 and prerequisite is not None:
            raise ValueError("Stage 1 must not have a prerequisite")
        if course["stage_number"] > 1 and (
            not isinstance(prerequisite, str) or not prerequisite.strip()
        ):
            raise ValueError("Stages after Stage 1 require requires_course")
    activities = [*course["lessons"], *course.get("practice", [])]
    documents = course.get("documents", [])
    for item in [course, *activities, *documents]:
        if not item.get("id") or item["id"] in seen:
            raise ValueError("Missing or duplicate id " + str(item.get("id")))
        seen.add(item["id"])
    for activity in activities:
        if not activity.get("title") or not activity.get("tasks"):
            raise ValueError("Empty activity " + activity.get("id", "<unknown>"))
        for task in activity["tasks"]:
            if not task.get("id") or task["id"] in seen or not task.get("text"):
                raise ValueError("Invalid or duplicated task " + str(task.get("id")))
            if not isinstance(task.get("optional"), bool):
                raise ValueError("Task optional must be boolean")
            seen.add(task["id"])
    lesson_positions = {lesson["id"]: index for index, lesson in enumerate(course["lessons"])}
    lesson_tasks = {
        task["id"]: index
        for index, lesson in enumerate(course["lessons"])
        for task in lesson["tasks"]
    }
    for unit in course.get("practice", []):
        anchor = unit.get("route_after")
        if "route_after" in unit and (
            not isinstance(anchor, str) or anchor not in lesson_positions
        ):
            raise ValueError("Invalid practice route_after: " + unit["id"])
        # Core progress is defined by lessons. Embedded practice is elective.
        if anchor and any(not task["optional"] for task in unit["tasks"]):
            raise ValueError("Integrated practice must be optional: " + unit["id"])
        if "reuse_task_id" in unit:
            reuse = unit["reuse_task_id"]
            if (
                not anchor
                or len(unit["tasks"]) != 1
                or not isinstance(reuse, str)
                or reuse not in lesson_tasks
                or lesson_tasks[reuse] > lesson_positions[anchor]
            ):
                raise ValueError("Invalid practice reuse_task_id: " + unit["id"])
    def validate_scale(values, size, label):
        if not isinstance(values, list) or len(values) != size or any(not isinstance(value, str) or not value.strip() for value in values):
            raise ValueError("Invalid " + label)

    if "skill_scale" in course:
        validate_scale(course["skill_scale"], 5, "skill_scale")
    if "rubric_title" in course and (not isinstance(course["rubric_title"], str) or not course["rubric_title"].strip()):
        raise ValueError("Invalid rubric_title")
    for criterion in course.get("rubric", []):
        if not criterion.get("id") or criterion["id"] in seen or criterion.get("max") != 2:
            raise ValueError("Invalid or duplicated rubric criterion")
        if "levels" in criterion:
            validate_scale(criterion["levels"], 3, "rubric levels")
        seen.add(criterion["id"])
    for doc in documents:
        if not isinstance(doc.get("body"), str):
            raise ValueError("Document requires Markdown body")
    if track_fields and not any(
        task.get("optional") is False
        for lesson in course["lessons"]
        for task in lesson["tasks"]
    ):
        raise ValueError("A tracked course needs at least one mandatory lesson task")


def validate_track_courses(courses: list[dict]) -> None:
    tracks: dict[str, dict[int, dict]] = {}
    for course in courses:
        if "track_id" not in course:
            continue
        stages = tracks.setdefault(course["track_id"], {})
        number = course["stage_number"]
        if number in stages:
            raise ValueError(f"Duplicate stage number {number} in track {course['track_id']}")
        stages[number] = course

    # These IDs are reserved for the ML Engineer track. Once Stage 1 opts
    # into the track, a future stage cannot accidentally publish as standalone
    # merely because its author forgot the prerequisite metadata.
    if "ml-engineer" in tracks:
        for course in courses:
            if course["id"] in {"ml-foundations", "ml-classical", "ml-engineering"}:
                if course.get("track_id") != "ml-engineer":
                    raise ValueError(
                        f"{course['id']} must declare track_id='ml-engineer'"
                    )

    for track_id, stages in tracks.items():
        numbers = sorted(stages)
        if numbers != list(range(1, numbers[-1] + 1)):
            raise ValueError(f"Track {track_id} has a missing stage")
        if stages[1]["requires_course"] is not None:
            raise ValueError(f"Stage 1 in track {track_id} cannot have a prerequisite")
        for number in numbers[1:]:
            expected = stages[number - 1]["id"]
            if stages[number]["requires_course"] != expected:
                raise ValueError(
                    f"Stage {number} in track {track_id} must require {expected}"
                )


def load_courses(public_only: bool = False) -> list[dict]:
    public = {p.name: p for p in (ROOT / "content/courses").glob("*.json")}
    private = {} if public_only else {p.name: p for p in (ROOT / "content/private").glob("*.json")}
    catalog = {**public, **private}
    courses = []
    seen = set()
    for name, path in sorted(catalog.items()):
        manifest = json.loads(path.read_text(encoding="utf-8"))
        course = manifest
        adapter_name = manifest.get("source_adapter")
        if adapter_name and name not in private:
            if adapter_name not in SOURCE_ADAPTERS:
                raise ValueError(f"Unknown source adapter: {adapter_name}")
            build, available = SOURCE_ADAPTERS[adapter_name]
            if available():
                course = build()
                if course["id"] != manifest["id"]:
                    raise ValueError("Source adapter returned a different course ID")
        if manifest.get("default_enrollment") is True:
            course["default_enrollment"] = True
        validate_course(course, seen)
        courses.append(course)
    validate_track_courses(courses)
    return courses
