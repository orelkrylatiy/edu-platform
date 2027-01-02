# Optional reinforcement — Stage 1 and Stage 2

The reinforcement feature is not a second course, an exam or a mastery score.
It shows **one fresh exercise** after a delay; the learner solves it wherever
they prefer. No written answer, solution reveal, rating, daily quota or
catch-up list. Done means the learner chose to mark the exercise complete;
Skip dismisses it without claiming mastery. Neither modifies course progress.

## Editorial audit (current main content pin)

Reviewed against the exact content revision
`bfb7b87ad53872a619d99f1411fe1f765bb6613d` (Foundations v15, Classical ML v9),
including required and optional practice/assessment tasks. Course manifests
and `content.lock` are unchanged.

1. **Overlap:** the previous bank had 75 cards (55 + 20); 28 Foundations
   cards linked to URLs also present in course practice or assessment. Some
   were the very same exercise/scope (If-Else, Loops, List Comprehensions,
   Zipped!, NumPy numbered exercises, LeetCode Pandas, SQLBolt full lesson
   sets, PGExercises, DataLemur and mlcourse.ai). URL overlap is a conservative
   indicator, not necessarily proof of identical scope. No Stage 2 original
   practice URL matched its then-current review cards. That bank still
   recycled the same question after every rating. All 75 prior IDs are retired,
   not rewritten or reused.
2. **Replacement:** 88 original, self-contained transfer exercises, 45 in
   Foundations and 43 in Classical ML, with fresh IDs, titles and concrete
   fixtures/scenarios. They are authored for this feature, not claimed as
   exercises taken from external websites. Same concepts are intentionally
   tested in different contexts, e.g. packing and park fees instead of
   HackerRank I/O/branching, sensor calibration instead of NumPy 100,
   devices/rooms instead of SQLBolt's movie/company schemas, shipping data
   instead of Adult EDA, new numerical fixtures and decision scenarios in ML.
   All 33 Foundations lessons and 39 Classical ML lessons have at least
   one task; the three formal project review/assessment lessons are excluded
   (no duplicate project submission). Previously uncovered math, OLS, KNN,
   Naive Bayes, PCA, CatBoost, CV and reproducibility now have exercises.
   All task anchors and module names were checked against the pinned manifests.
   The questions use concepts from their owning lessons or earlier material;
   they give data/schema, requested output and relevant boundary assumptions.
3. **Identity/checks:** unique identifiers, titles and prompts; no external
   exercise URL, copied course task text, answer, model solution or rating
   fields in the bank. Automated checks reject exact course-text duplicates,
   invalid anchors, missing planned coverage and duplicate prompts/IDs. Manual
   comparison covers the question intent and fixtures; it cannot establish
   that no similar question exists anywhere online or inside a gated platform.
   No claim of external exercise acceptance or automated solution grading.

## Cadence and state

- First eligibility: 14 elapsed days after the last required task of the
  owning lesson was completed, with valid recorded dates; for optional-only
  lessons, all their tasks must be completed. Only enrolled ML stages are
  eligible. Unchecking the owning lesson removes its exercise from selection.
- Global spacing: at least 21 elapsed days after the last Done or Skip,
  across both stages. Dates are computed from the actual action, not an
  overdue date. Missing weeks produce no daily catch-up queue. The badge
  is either absent or 1. When the slot opens selection favors the least
  recently served stage/module among exercises eligible at opening; ties use
  earliest original eligibility and stable authored order. A later-eligible
  exercise cannot displace an open slot.
- Settings `review:<exercise-id>` retain version 2 status (completed or
  skipped) and lastReviewedAt. No answers, ratings, interval-index or
  next-due state is written. One-used exercises never appear again, even
  after several years; when eligible unused bank entries run out the feature
  waits for further course progress/new authored entries. Finite bank is
  deliberately not recycled or auto-generated. Existing version 1 rating
  records remain stored and may impose the global quiet period but cannot
  mark any new exercise as done. Existing course checkboxes/notes/rubric
  records are unchanged; settings sync remains the existing per-account sync.
- Time estimates 4–6 minutes are guidance, not timers. No review blocks
  continuing the course. The original lesson link is optional context, not a
  duplicate submission or solution.
