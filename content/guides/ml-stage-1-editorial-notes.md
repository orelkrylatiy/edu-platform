# ML foundations v4 — editorial change log

Scope: existing stage 1 only. No new curriculum, exercises, source statements or stage 2/3 edits. Based on content v3 (commit 9842683f3dc8b816874e1f82dd4bedcc5c44ec11).

- Official Yandex Handbook moved to contest.yandex.ru/tracks/python; all 16 lesson links were checked against public navigation. The old course's exact contest task letters could not be verified anonymously, so the existing v3 HackerRank/LeetCode practice selections are retained rather than inventing Yandex task names or claiming equivalence.
- The four synthetic local checks and the duplicate optional List Comprehensions in lesson 4 were removed from learner-visible data. The original task remains in lesson 8.
- SQL uses the existing seven named Karpov modules and three existing DataLemur tasks. Stepik retains chapter 1, lessons 1.1–1.10. Internal individual task IDs require platform access.
- Math follows the six topics of the original Karpov course, whose lesson numbers and titles are publicly confirmed. The existing 3Blue1Brown/OpenStax references remain supplemental. No fabricated problems. Mock uses existing accepted solutions and the original EDA assignment, not synthetic interview questions.
- Adult EDA question 7's target group and question 8's marital-status rule clarified against the original assignment. Direct original CSV and task links retained.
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
