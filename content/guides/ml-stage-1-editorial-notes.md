# ML foundations v4 — editorial change log

Scope: existing stage 1 only. No new curriculum, exercises, source statements or stage 2/3 edits. Based on content v3 (commit 9842683f3dc8b816874e1f82dd4bedcc5c44ec11).

- Official Yandex Handbook moved to contest.yandex.ru/tracks/python; all 16 lesson links were checked against public navigation. The old course's exact contest task letters could not be verified anonymously, so the existing v3 HackerRank/LeetCode practice selections are retained rather than inventing Yandex task names or claiming equivalence.
- The four synthetic local checks and the duplicate optional List Comprehensions in lesson 4 were removed from learner-visible data. The original task remains in lesson 8.
- SQL uses the existing seven named Karpov modules and three existing DataLemur tasks. Stepik retains chapter 1, lessons 1.1–1.10. Internal individual task IDs require platform access.
- Math follows the six topics of the original Karpov course, whose lesson numbers and titles are publicly confirmed. Extra 3Blue1Brown/OpenStax references were removed from learner route. No fabricated problems. Mock uses existing accepted solutions and the original EDA assignment, not synthetic interview questions.
- Adult EDA question 7's target group and question 8's marital-status rule clarified against the original assignment. Assignment and CSV file page checked; original loading cell retained. Raw download was not tested.
- All existing activity, document and rubric IDs preserved. Retained task IDs unchanged; new IDs for semantically changed optional math and mock tasks. Removed task IDs are not reused. Legacy user records remain in SQLite; no automatic equivalence or transfer of checkboxes to newly assigned exercises.
- Existing time budgets retained as estimates; optional algorithms overlap with Python. No additional report requirements.
- JSON structure checked for stable activity IDs, task text/optional flags and unique IDs. Full application validation via main pin PR required before publishing. Human review still pending (reviewed:false).

Removed task IDs (22):
- `ml-foundations-py-24-v3-exercise-1`
- `ml-foundations-py-33-v3-local`
- `ml-foundations-py-42-v3-local`
- `ml-foundations-py-61-v3-local`
- `ml-foundations-py-62-v3-local`
- `ml-foundations-math-vectors-v3-material`
- `ml-foundations-math-vectors-v3-exercise`
- `ml-foundations-math-norms-v3-material`
- `ml-foundations-math-norms-v3-exercise`
- `ml-foundations-math-derivative-v3-material`
- `ml-foundations-math-derivative-v3-exercise`
- `ml-foundations-math-optimization-v3-material`
- `ml-foundations-math-optimization-v3-exercise`
- `ml-foundations-math-multivariable-v3-material`
- `ml-foundations-math-multivariable-v3-exercise`
- `ml-foundations-math-gradient-v3-material`
- `ml-foundations-math-gradient-v3-exercise`
- `ml-foundations-mock-python-v3-scenario`
- `ml-foundations-mock-sql-v3-scenario`
- `ml-foundations-mock-pandas-v3-scenario`
- `ml-foundations-mock-final-v3-scenario`
- `ml-foundations-mock-reserve-v3-scenario`

New task IDs (11):
- `ml-foundations-math-vectors-v4-original`
- `ml-foundations-math-norms-v4-original`
- `ml-foundations-math-derivative-v4-original`
- `ml-foundations-math-optimization-v4-original`
- `ml-foundations-math-multivariable-v4-original`
- `ml-foundations-math-gradient-v4-original`
- `ml-foundations-mock-python-v4-review`
- `ml-foundations-mock-sql-v4-review`
- `ml-foundations-mock-pandas-v4-review`
- `ml-foundations-mock-final-v4-review`
- `ml-foundations-mock-reserve-v4-review`

## Second and third review — 2026-12-11

All 52 retained public URLs were opened in this review (Yandex 4.2 through its official chapter navigation). Public pages/statements were readable; the Stepik landing page confirmed course identity but the live syllabus requires client-side loading, so chapter numbers/titles were cross-checked against https://www.classcentral.com/course/stepik-osnovy-statistiki-10529 and the existing plan. Stepik warns of inaccuracies in old material. No authenticated submission flows or closed exercise IDs were tested. The raw CSV URL could not be fetched by the review tool; the GitHub file page and the original assignment's DATA_URL cell were verified. No claim of successful execution of the notebook.

- Removed complex-number arithmetic/operator overloading from introductory OOP; retained the existing inheritance exercise in 5.2.
- Removed Drop Missing Data and Combine Two Tables (dropna/merge not taught in current handbook chapter). Group Sold Products By The Date remains optional because its custom aggregation goes beyond introductory groupby; Select Data remains required. Main EDA is the original Adult assignment.
- Removed Mean, Var, and Std from NumPy: variance/standard deviation are covered later in the agreed statistics block. Retained shape/transpose and axis operations, with the original exercise's own explanation where needed.
- Original Karpov math topics preserved, extra sources removed. No Hessian, spectral decomposition, or additional textbooks.
- All ten Adult EDA prompts checked against the original. No model training or extra EDA project. SQL exercise statements and the seven Karpov module names checked. No invented questions, no duplicate compulsory reports.
- LeetCode and NeetCode variants differ slightly in inputs/return ordering; reuse a previously accepted analogous solution without claiming a second submission. Existing learner records are not modified; deleted IDs are not reused.
- Existing estimates preserved, not measured durations; all 29 lessons and 17 optional activities retained. No stage 2/3 changes.

Additional removed task IDs:
- `ml-foundations-py-51-v3-exercise-1`
- `ml-foundations-py-62-v3-exercise-2`
- `ml-foundations-py-62-v3-exercise-4`
- `ml-foundations-py-61-v3-exercise-4`

## Retained URLs and review result

- https://contest.yandex.ru/tracks/python/basic-python-constructs/conditional-statements — official article/navigation verified
- https://contest.yandex.ru/tracks/python/basic-python-constructs/input-output-numbers-strings-formatting — official article/navigation verified
- https://contest.yandex.ru/tracks/python/basic-python-constructs/loops — official article/navigation verified
- https://contest.yandex.ru/tracks/python/basic-python-constructs/nested-loops — official article/navigation verified
- https://contest.yandex.ru/tracks/python/basic-python-constructs/what-you-learned — official article/navigation verified
- https://contest.yandex.ru/tracks/python/collections-and-memory/built-in-collection-tools — official article/navigation verified
- https://contest.yandex.ru/tracks/python/collections-and-memory/list-comprehensions-and-python-memory-model — official article/navigation verified
- https://contest.yandex.ru/tracks/python/collections-and-memory/sets-and-dictionaries — official article/navigation verified
- https://contest.yandex.ru/tracks/python/collections-and-memory/strings-tuples-lists — official article/navigation verified
- https://contest.yandex.ru/tracks/python/data-processing-libraries/math-and-numpy — official article/navigation verified
- https://contest.yandex.ru/tracks/python/data-processing-libraries/pandas — official article/navigation verified
- https://contest.yandex.ru/tracks/python/functions-in-python/functions-scopes-and-parameters — official article/navigation verified
- https://contest.yandex.ru/tracks/python/functions-in-python/positional-keyword-higher-order-and-lambda-functions — official article/navigation verified
- https://contest.yandex.ru/tracks/python/object-oriented-programming/magic-methods-overriding-and-inheritance — official article/navigation verified
- https://contest.yandex.ru/tracks/python/object-oriented-programming/python-exceptions-and-modules — official article/navigation verified
- https://contest.yandex.ru/tracks/python/object-oriented-programming/python-object-model-classes-fields-methods — official article/navigation verified
- https://datalemur.com/questions/matching-skills — original task statement verified
- https://datalemur.com/questions/sql-histogram-tweets — original task statement verified
- https://datalemur.com/questions/sql-page-with-no-likes — original task statement verified
- https://git-scm.com/book/ru/v2 — book contents and chapter titles verified
- https://github.com/Yorko/mlcourse.ai/blob/main/data/adult.data.csv — file page verified; raw download not tested
- https://karpov.courses/mathsds — public syllabus verified; enrolled lesson content not tested
- https://karpov.courses/simulator-sql — public syllabus verified; enrolled lesson content not tested
- https://leetcode.com/problems/contains-duplicate/ — original task statement verified
- https://leetcode.com/problems/group-sold-products-by-the-date/ — original task statement verified
- https://leetcode.com/problems/select-data/ — original task statement verified
- https://leetcode.com/problems/two-sum/ — original task statement verified
- https://leetcode.com/problems/valid-anagram/ — original task statement verified
- https://leetcode.com/problems/valid-palindrome/ — original task statement verified
- https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult.html — original reading/assignment verified
- https://mlcourse.ai/book/topic01/topic01_pandas_data_analysis.html — original reading/assignment verified
- https://neetcode.io/problems/binary-search/question — original task statement verified
- https://neetcode.io/problems/duplicate-integer/question — original task statement verified
- https://neetcode.io/problems/is-anagram/question — original task statement verified
- https://neetcode.io/problems/is-palindrome/question — original task statement verified
- https://neetcode.io/problems/two-integer-sum/question — original task statement verified
- https://neetcode.io/problems/validate-parentheses/question — original task statement verified
- https://stepik.org/course/76/promo — public course page; live lesson list/submission not verified
- https://www.hackerrank.com/challenges/30-inheritance/problem — original task statement verified
- https://www.hackerrank.com/challenges/exceptions/problem — original task statement verified
- https://www.hackerrank.com/challenges/itertools-combinations/problem — original task statement verified
- https://www.hackerrank.com/challenges/itertools-product/problem — original task statement verified
- https://www.hackerrank.com/challenges/list-comprehensions/problem — original task statement verified
- https://www.hackerrank.com/challenges/map-and-lambda-expression/problem — original task statement verified
- https://www.hackerrank.com/challenges/np-shape-reshape/problem — original task statement verified
- https://www.hackerrank.com/challenges/np-sum-and-prod/problem — original task statement verified
- https://www.hackerrank.com/challenges/np-transpose-and-flatten/problem — original task statement verified
- https://www.hackerrank.com/challenges/py-if-else/problem — original task statement verified
- https://www.hackerrank.com/challenges/python-division/problem — original task statement verified
- https://www.hackerrank.com/challenges/python-loops/problem — original task statement verified
- https://www.hackerrank.com/challenges/write-a-function/problem — original task statement verified
- https://www.hackerrank.com/challenges/zipped/problem — original task statement verified

- Additional source: https://ubogoeva.github.io/R4Analytics/posts/review_of_statistics_course.html — opened via Stepik's own course notice. The first-part correction covers actual errors in variance, CLT and confidence intervals. Only that section is recommended; no new assignment. Total retained source URLs: 53 (52 plus this correction).

## v5 — replacement of inaccessible Karpov sources (2026-12-12)
Owner explicitly requested replacement because the website does not load. Scope: seven SQL lessons and six optional math activities; remaining content unchanged. SQLBolt teaches portable read queries with in-page exercises (browser SQL dialect, not a claim of PostgreSQL execution); existing DataLemur and selected PGExercises use PostgreSQL. SQLBolt's subquery page has no built-in exercise; use PGExercises' original correlated subquery problem with the source's schema and expected output. The HAVING exercise supplements lesson 11, which explains HAVING but does not require it in every task. SQLBolt's introductory page has no exercise, so remove the redundant practice checkbox. No additional SQL topics, no CTE/window functions, no extra projects. OpenStax selected numbered problems and a narrow original norms exercise E3 from Computational Optimization for AI replace Karpov math; no invented questions. Math stays optional. Public pages and exact exercise prompts inspected; no browser JS execution or authenticated submission tested. Old time budgets unchanged and remain estimates, not measured durations. Existing activity IDs unchanged; changed task IDs retired rather than mapping old completion to new assignments. All other tasks unchanged.

Retired task IDs:
- ml-foundations-sql-intro-read
- ml-foundations-sql-intro-solve
- ml-foundations-sql-select-read
- ml-foundations-sql-select-solve
- ml-foundations-sql-filter-read
- ml-foundations-sql-filter-solve
- ml-foundations-sql-agg-read
- ml-foundations-sql-agg-solve
- ml-foundations-sql-group-read
- ml-foundations-sql-group-solve
- ml-foundations-sql-subquery-read
- ml-foundations-sql-subquery-solve
- ml-foundations-sql-join-read
- ml-foundations-sql-join-solve
- ml-foundations-math-vectors-v4-original
- ml-foundations-math-norms-v4-original
- ml-foundations-math-derivative-v4-original
- ml-foundations-math-optimization-v4-original
- ml-foundations-math-multivariable-v4-original
- ml-foundations-math-gradient-v4-original

## Repeat verification of v5
Opened all 22 replacement source pages (11 SQLBolt, 2 PGExercises, 8 OpenStax, 1 norms chapter). Verified SQLBolt exercise counts for lessons 1, 10, 11 and named tasks; PGExercises statements and expected results; OpenStax §7.5 no.19 is BC matrix multiplication, §2.3 nos.123/125 are dot products, §3.3 nos.107/109 are polynomial derivatives, §4.3 no.129 is quadratic extrema, §4.1 no.1 is evaluation, §4.6 no.280 is a two-variable gradient, and norms E3 exists. Replaced Calculus 3 §4.3 no.113 (limit definition required) with original Example 4.15(1), independently solve before reading solution. Added PostgreSQL LIKE/ILIKE clarification, based on the official documentation. SQLBolt interactive JavaScript and PGExercises query runner were not executed; public statements accessible. No claim of access from learner's network. No changes outside the requested source blocks and guide.

## v6 — integrated optional study route
Existing lesson and practice IDs and all task IDs/text preserved. Practice units use route_after references to existing lessons; order within each anchor follows practice array order. Four existing analogous LeetCode tasks suppress the respective NeetCode recommendations (reuse_task_id); no completion records copied. All six algorithms after Python 14, data mock after 16, SQL mock after 24, final mock then math after 29. Reserve intentionally catalog-only. Core progress and time estimates unchanged. No new material, no changes to stages 2/3. Runtime validation required before release.

## v7 — topic-level practice placement
Valid Palindrome anchored after lesson 6; Contains Duplicate, Valid Anagram, Two Sum after lesson 7. Valid Parentheses, Binary Search and Python mock remain after lesson 14; later blocks and pre-stage-2 math retain their anchors. Practice catalog order follows route order. All activity/task IDs, text, sources, optionality and time estimates preserved. Existing equivalent-task links unchanged. No repeated sidebar catalog for integrated courses; standalone Practice tab remains the catalog. No source changes.

## v8 — remove repetitive checks and align the evidence rubric (2026-12-13)
Owner explicitly requested removing duplicate solved exercises and vague oral checks, comprehensive review and publication. Scope: ML Foundations stage 1 only. Removed nine elective activities (four LeetCode/NeetCode analogues and five mock/reserve reviews), and converted Yandex §2.5 summary to an ungraded optional reference in the preceding lesson. No replacements merely to fill a card. Remaining 28 lessons retain activity and task IDs, 57 required tasks unchanged; 8 elective activities, 83 total visible task records. Renumbered display titles; grouped NumPy/pandas, Git, EDA separately; moved joins before aggregation/subqueries and two unique algorithm exercises after collection prerequisites. Core budget 2970 min; all lesson budget 3085 min; remaining electives 600 min. No change to source exercises or optionality. Clarified Two Sum indices, pandas filtering/group output, Fibonacci cubes, DataLemur output, Stepik material vs exercises, exact Pro Git chapters, EDA columns and education categories, norms/gradient validation. No new exercise or solution. New rubric measures observable existing work; old general rubric IDs retired, no transfer of scores. Existing stored task/notes/chat/rubric data is not deleted or reassigned.

Source pass: all retained public sources opened in review, including Yandex §4.2 via official chapter navigation, HackerRank, LeetCode, SQLBolt, PGExercises, DataLemur, NeetCode, OpenStax numbered exercises, norms E3, Pro Git sections, original mlcourse.ai ten questions and CSV file page. Stepik public page returned no readable syllabus in direct fetch; course notice and exact chapter numbers cross-checked from indexed official page and Class Central. No authenticated exercise submission, interactive SQL runner, raw CSV download, or notebook execution verified. Source constraints retained; no claim that third-party pages work from every learner network. New criteria concern existing outputs only. Human review flag remains false.

Retired task IDs:
- ml-foundations-py-25-read
- ml-foundations-algo-palindrome-solve
- ml-foundations-algo-duplicate-solve
- ml-foundations-algo-anagram-solve
- ml-foundations-algo-two-sum-solve
- ml-foundations-mock-python-v4-review
- ml-foundations-mock-pandas-v4-review
- ml-foundations-mock-sql-v4-review
- ml-foundations-mock-final-v4-review
- ml-foundations-mock-reserve-v4-review

Retired rubric IDs:
- ml-foundations-rubric-correct
- ml-foundations-rubric-independent
- ml-foundations-rubric-understanding
- ml-foundations-rubric-review

Exact revision requires main CI before publication.

## v9 — targeted applied practice (2026-12-14)
Owner requested and authorized the addition of the practice from the preceding audit and publication. All 83 existing task IDs and optionality retained; 18 new required task records, 30 lessons, 8 existing electives, 75 required records. Core 3630 min (60 ч 30 мин), all lessons 3745 min, electives 600 min. Added 120 min NumPy (original #25,24,22,58,52; inspected prompts and original solutions), 180 min pandas (LeetCode #2887,2882,2886,1378,1251, exact public statements and Pandas schemas), 210 min SQL (DataLemur CTE and ranking tutorials, PGExercises fachours2 and rankmembers, DataLemur Highest-Grossing Items Medium), 150 min visual analysis (original mlcourse.ai demo assignment 2 sections 1.4,2.1,2.4 with prerequisites from 1.2; source CSV page and original solution page inspected). Avoided deprecated violinplot scale and irrelevant clinical interpretation. No additional oral checks. Retired v8 data/sql/eda rubric IDs because the evidence scope changed; Python/statistics rubric IDs and all old task data retained. Math route now anchored after final visualization lesson. Corrected stale stage-1 hours and entry requirements in stage-2/3 draft; otherwise unchanged. No private content.

Source review: opened all retained URLs or their canonical equivalent via official navigation. Original contest.yandex.ru/tracks/python paths unavailable in web reader; mapped all 16 to the same numbered sections in official education.yandex.ru handbook, using index navigation. Some official articles (§2.1, §6.2) returned no readable full page in this environment; section identity confirmed from index; §2.2/3.2 confirmed also from indexed official text. Select Data and norms E3 direct fetch limited, confirmed via indexed original source. Stepik promo and all existing public exercises inspected to extent available; no login-gated submissions or interactive SQL runners verified. New original prompts read; no authenticated Accepted submission or raw CSV download/notebook execution verified. GitHub file pages confirmed datasets exist. Public visibility and network availability for a learner are not guaranteed. Human review remains false. Application CI required for exact revision.


## v10 — module grouping metadata (2026-12-16)
Split the former combined "NumPy и pandas" lesson module into "NumPy" and "Pandas". Added `module` metadata to the 8 existing optional practice activities: the two algorithm activities use "Python"; six stage-2 math activities use "Математика". All 101 task/activity IDs, order, task text, required/optional flags, anchors, estimated minutes and existing progress semantics remain unchanged. Practice catalog now explicitly describes 8 sections and 14 tasks, with algorithm practice after Python collections and mathematics after visual EDA. No new exercises and no new rubric criteria.

## v11 — database fundamentals and point-in-time SQL (2026-12-18)

Owner approved lessons 24.1–24.3 as mandatory foundation, not a DBA specialization. Insertion between original lessons 24 and 25; all 30 earlier lesson objects, 87 existing lesson tasks, 8 electives (14 tasks), their IDs/order/optionality and five earlier rubric criteria are unchanged. New required records: 8; totals: 33 lessons, 109 tasks including 83 required, core 3975 min (66 h 15 min), all lessons 4090 min (68 h 10 min), optional practice 600 min. The 345-min estimates assume a working local PostgreSQL installation; first setup may take additional time. No progress records are copied; the core denominator changes intentionally. New criterion ml-foundations-rubric-v11-database-features evaluates the new lab evidence only.

Pass 1: the requested scope (database/DBMS, relationships, keys, 1NF–3NF, denormalization, SQL/NoSQL, OLTP/OLAP, DDL/DML, constraints, transaction purpose/ACID, index purpose, CSV to pandas, CASE/COALESCE/CAST, LAG/LEAD, time windows, UNION/ALL, cumulative aggregates, point-in-time ML features) is covered after existing SQL basics and before statistics. Advanced normalization, tuning, locking/isolation detail, NoSQL implementation and pipelines are deferred. The owner expressly requested the end-to-end laboratory; its synthetic fixture and original tasks are authored here, not claimed as third-party exercises. No new unrelated reports or repeat submissions.

Pass 2: 17 unique new source URLs inspected via public web reader: IBM database, ERD cardinality, normalization, OLTP/OLAP; PostgreSQL 18 tutorial index and constraints, indexes, client copy, conditional/window/date/union/cast sections and download page; SQLAlchemy 2.0 psycopg dialect, pandas read_sql_query, Feast v0.50 point-in-time concept. Official PostgreSQL tutorial section numbers match its index; content predominantly English, lesson explanations Russian. Existing sources untouched. No authenticated platform submissions, fresh PostgreSQL installation, native SQL or connection execution in the authoring environment (server/driver unavailable). Learner network access not guaranteed.

Pass 3: checked ordered lessons, counts, ID uniqueness, old lesson/practice/rubric equality, mandatory flags, guide and embedded guide synchronization and application schema/track validation. Synthetic input parsed and independently computed reference outcomes in Python, including expected feature table and invariance after future-event amount change. Native PostgreSQL / pandas execution and full frontend, server, container and browser checks require the integration PR CI. Owner review remains pending; reviewed=false. Stage 2 curriculum draft not modified.

### Final scope adjustment before publication
Owner requested the lighter core and explicitly approved merge after verification. This supersedes the initial v11 time/count paragraph above: 24.1=45, 24.2=90, 24.3=120 minutes, total core addition 255 min; 3 new anchored optional blocks (45+15+30 minutes), with deeper normalization/NoSQL/OLTP, index/transaction reading and event-analysis practice. Required tasks 81, all tasks 110 (including 17 in 11 elective activities), 33 lessons, core 3885 min, all lessons 4000 min, elective 690 min. Old 30 lesson objects, 87 lesson tasks, 8 elective objects and 5 rubric criteria unchanged. Optionality and anchors preserve progress semantics. New links include PostgreSQL 18 tutorial-transactions, inspected in previous source pass. 18 distinct new URLs; deeper links excluded from the mandatory route. No additional report or duplicate SQL submissions. Native SQL and full CI verified separately on exact integration pin before merge.

---

# Этап 1 — редакторская ревизия v14

Reviewed: false. Изменены только четыре SQL-практики, их теоретический контекст и критерий рубрики. У неизменённых задач сохранены ID; четыре новые задачи и новый критерий не наследуют старые отметки.

| Навык | Выбранный источник | Проверка и ограничения |
|---|---|---|
| PostgreSQL, DDL, ключи, CSV | [freeCodeCamp World Cup Database](https://github.com/freeCodeCamp/learn-world-cup-database/blob/main/TUTORIAL.md), Parts 1–2 | Проверены инструкции и user stories 1.1; исполнитель тестов не запускался. CRUD и rollback остаются в теории, не в этом упражнении. |
| Python и SQL | [Think and Compute, Lab 11](https://thinkcompute.github.io/lab-11.html), Exercise 4.1 | Условие, исходные файлы и раскрываемое решение доступны на странице. SQLite вместо PostgreSQL; подключение PostgreSQL остаётся материалом. |
| Исторические признаки | [System Design Sandbox, Point-in-Time Feature Joins](https://www.systemdesignsandbox.com/learn/point-in-time-feature-joins) | Проверены условие, SQL-replay, результаты, тест на будущие версии и критерии. Это новый независимый ресурс, не университетская платформа; преимущество — точное совпадение навыка point-in-time. Нет отдельной практики RFM-агрегаций и выгрузки в pandas в этом задании. |
| Оконные функции | [TRU DASC 5410, Lecture 10](https://tru-dasc.github.io/DASC_5410_instructors/lectures/lecture10.html), Exercise 2 | Проверены условие и раскрываемое решение. Университетский сервер требует аккаунта; локальный публичный dvdrental предоставлен отдельной ссылкой. Импорт не запускался. |

Существующие оригинальные упражнения и проекты не перерабатывались. Карточки повторения остаются отдельным незавершённым фронтом ревизии; их источник и независимость необходимо проверять отдельно. Общий плановый бюджет сохранён, не подтверждён замером реального времени выполнения.

## v15 — восстановление покрытия формирования признаков

24.3: [SQLPad — SQL for Data Scientists](https://www.sqlpad.io/tutorial/ultimate-guide-to-sql-interview-questions-for-data-scientists-in-2024/), Question 1: Build a feature using only information known at the cutoff. Проверены исходные CTE fixture, PostgreSQL 16 запрос и ожидаемый результат: агрегация COUNT/SUM сырых событий за 7 дней, LEFT JOIN, COALESCE, границы окна и оба времени (event/availability), включая пользователя без событий. SQL не запускался. Это ближе к первоначальной задаче расчёта признаков, но AVG/MAX, recency, экспорт pandas не входят в упражнение. 24.2: [Epireum 3.6 Challenge](https://maarthala.github.io/data-engineering-lab/unit3/databases/) — самостоятельная SQL-агрегация выручки по категориям и расчёт доли в pandas. Оригинальный [02_shopflow.sql](https://github.com/maarthala/data-engineering-lab/blob/main/local/init_scripts/lab-db/02_shopflow.sql) прочитан, содержит полный DDL и генерацию данных, включая products/orders/order_items. Запускать только в изолированной локальной учебной БД: файл удаляет одноимённую shopflow перед созданием. Не требуется платный аккаунт или полная инфраструктура Epireum. Данные случайные, поэтому не обещаем фиксированные числа; SQL и notebook не запускались. Новый ID задания и изменившегося критерия рубрики; не переносить оценки. 33 урока, 110 записей задач, 81 обязательная, часы и элективы без изменений. Остальные замены и карточки повторения не перепроверены полностью.
