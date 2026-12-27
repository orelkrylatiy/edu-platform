"""Guard the source-first ML foundation curriculum in the materialized public pack."""

from server.content import load_courses


def test_ml_foundations_reviewed_route():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    assert course["content_version"] >= 10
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
    assert len(sql) == 12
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
    assert course["content_version"] == 15
    units = {unit["id"]: unit for unit in course["practice"]}
    prefix = "ml-foundations-"
    assert len(course["lessons"]) == 33
    assert len(units) == 11
    assert sum(len(lesson["tasks"]) for lesson in course["lessons"] + course["practice"]) == 110
    assert sum(not t["optional"] for lesson in course["lessons"] for t in lesson["tasks"]) == 81
    assert not any("-mock-" in key for key in units)
    assert not any(unit.get("reuse_task_id") for unit in units.values())
    assert set(units) == {prefix + s for s in ("algo-parentheses", "algo-binary", "math-vectors", "math-norms", "math-derivative", "math-optimization", "math-multivariable", "math-gradient", "db-model-extra", "db-index-extra", "sql-feature-extra")}
    for suffix in ("algo-parentheses", "algo-binary"):
        assert units[prefix + suffix]["route_after"] == prefix + "py-34"
    assert all(unit["route_after"] == prefix + "eda-visual" for unit in units.values() if "-math-" in unit["id"])
    positions = {lesson["id"]: i for i, lesson in enumerate(course["lessons"])}
    assert positions[prefix + "sql-join"] < positions[prefix + "sql-agg"] < positions[prefix + "sql-group"] < positions[prefix + "sql-subquery"]
    assert list(dict.fromkeys(lesson["module"] for lesson in course["lessons"])) == ["Python", "NumPy", "Pandas", "SQL", "Статистика", "Git", "EDA"]
    assert [unit["module"] for unit in course["practice"][:2]] == ["Python", "Python"]
    assert all(unit["module"] == "SQL" for unit in course["practice"][2:5])
    assert all(unit["module"] == "Математика" for unit in course["practice"][5:])
    assert sum(len(unit["tasks"]) for unit in course["practice"]) == 17
    assert "17 заданий" in course["practice_description"]
    assert len(course["rubric"]) == 6
    assert {r["id"] for r in course["rubric"]} == {prefix + "rubric-" + suffix for suffix in ("v8-python", "v9-data", "v9-sql", "v8-statistics", "v9-eda", "v15-database-features")}
    assert all(len(r["levels"]) == 3 for r in course["rubric"])
    assert len(course["skill_scale"]) == 5
    assert all(t["type"] != "assessment" for u in units.values() for t in u["tasks"])
    assert sum(u["minutes"] for u in units.values()) == 690
    assert sum(lesson["minutes"] for lesson in course["lessons"] if any(not t["optional"] for t in lesson["tasks"])) == 3885


def test_ml_foundations_applied_practice_coverage():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    lessons = {lesson["id"].removeprefix("ml-foundations-"): lesson for lesson in course["lessons"]}
    prefix = "ml-foundations-v9-"
    expected = {
        "py-61": ("numpy-mask", "numpy-matmul", "numpy-standardize", "numpy-center", "numpy-distances"),
        "py-62": ("pandas-missing", "pandas-duplicates", "pandas-dtype", "pandas-merge", "pandas-weighted-merge"),
        "sql-cte-window": ("sql-cte-read", "sql-cte-max", "sql-window-read", "sql-window-rank", "sql-top2"),
        "eda-visual": ("viz-clean", "viz-heatmap", "viz-countplot"),
    }
    for name, suffixes in expected.items():
        tasks = [task for task in lessons[name]["tasks"] if task["id"].startswith(prefix)]
        assert [task["id"] for task in tasks] == [prefix + suffix for suffix in suffixes]
        assert all(not task["optional"] and "https://" in task["text"] for task in tasks)
    assert "100_Numpy_exercises.md" in lessons["py-61"]["body"]
    assert "average-selling-price" in lessons["py-62"]["tasks"][-1]["text"]
    assert "sql-highest-grossing" in lessons["sql-cte-window"]["tasks"][-1]["text"]
    assert "mlbootcamp5_train.csv" in lessons["eda-visual"]["body"]
    assert "countplot" in lessons["eda-visual"]["tasks"][-1]["text"]
    assert list(lessons).index("sql-consolidate") < list(lessons).index("sql-cte-window") < list(lessons).index("stat-sample")
    assert list(lessons)[-2:] == ["adult-eda", "eda-visual"]
    assert "contest.yandex.ru/tracks/python" not in str(course)


def test_database_foundations_core_and_electives():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    prefix = "ml-foundations-"
    lessons = course["lessons"]
    ids = [lesson["id"].removeprefix(prefix) for lesson in lessons]
    start = ids.index("sql-cte-window")
    assert ids[start:start + 5] == [
        "sql-cte-window", "db-fundamentals", "db-postgres-lab", "sql-ml-features", "stat-sample"
    ]
    core = lessons[start + 1:start + 4]
    assert [lesson["minutes"] for lesson in core] == [45, 90, 120]
    assert sum(len(lesson["tasks"]) for lesson in core) == 6
    assert all(not task["optional"] for lesson in core for task in lesson["tasks"])
    units = {unit["id"].removeprefix(prefix): unit for unit in course["practice"]}
    for suffix, anchor, minutes in [
        ("db-model-extra", "db-fundamentals", 45),
        ("db-index-extra", "db-postgres-lab", 15),
        ("sql-feature-extra", "sql-ml-features", 30),
    ]:
        unit = units[suffix]
        assert unit["route_after"] == prefix + anchor
        assert unit["minutes"] == minutes
        assert all(task["optional"] for task in unit["tasks"])
    assert "момент предсказания" in core[-1]["body"]
    assert "будущие строки" in core[-1]["body"]
    assert "pandas.read_sql_query" in core[1]["body"]


def test_practice_requires_independent_work():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    for activity in course["lessons"] + course["practice"]:
        for task in activity["tasks"]:
            if task["type"] == "practice":
                assert not task["text"].startswith(("Воспроизведи", "Повтори код", "Прочитай документацию"))
                assert "Выполни ячейки автора" not in task["text"]
    lessons = {lesson["id"]: lesson for lesson in course["lessons"]}
    lab = lessons["ml-foundations-db-postgres-lab"]
    feature = lessons["ml-foundations-sql-ml-features"]
    assert "```csv" not in lab["body"]
    assert "2025-02-01" not in feature["body"]
    units = [lab, feature] + [u for u in course["practice"] if u["id"].endswith("sql-feature-extra")]
    tasks = [t for u in units for t in u["tasks"] if t["type"] == "practice"]
    assert len(tasks) == 4
    for task in tasks:
        source = task["provenance"]
        assert source["kind"] == "exercise"
        assert source["url"].startswith("https://")
        if "solution_url" in source:
            assert source["solution_url"].startswith("https://")
        assert source["url"] in task["text"] and source["scope"] in task["text"]
        version = 8 if task["id"].startswith(("ml-foundations-v11-sql-features-dataset", "ml-foundations-v11-db-postgres-pandas")) else 7
        assert task["id"].endswith(f"-original-v{version}")
    assert len({(t["provenance"]["url"], t["provenance"]["scope"]) for t in tasks}) == 4


def test_historical_feature_exercise_uses_raw_events():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    lesson = next(item for item in course["lessons"] if item["id"] == "ml-foundations-sql-ml-features")
    task = next(t for t in lesson["tasks"] if t["type"] == "practice")
    assert "sqlpad.io/" in task["provenance"]["url"]
    assert task["provenance"]["scope"] == "Question 1: Build a feature using only information known at the cutoff"
    assert "из сырых событий" in lesson["body"]
    assert task["text"] in course["documents"][0]["body"]


def test_postgres_pandas_analogue_uses_local_author_database():
    course = next(c for c in load_courses(public_only=True) if c["id"] == "ml-foundations")
    lesson = next(item for item in course["lessons"] if item["id"] == "ml-foundations-db-postgres-lab")
    task = next(t for t in lesson["tasks"] if "postgres-pandas" in t["id"])
    assert "maarthala.github.io/data-engineering-lab/unit3/databases/" in task["provenance"]["url"]
    assert task["provenance"]["scope"] == "Challenge"
    assert "02_shopflow.sql" in lesson["body"]
    assert "SQLite" not in lesson["body"]
    assert task["text"] in course["documents"][0]["body"]
