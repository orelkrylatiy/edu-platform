# ML Engineer learning track — UI and unlock design

**Status:** Stage 1 and Stage 2 have actual manifests; Stage 3 is still a plan. The Stage 2 release pins an exact content revision, groups authorized catalog entries and enables an explicit next-stage action. Locked content remains absent from learner-facing APIs.

**Policy update:** Enrolled Stage 1 learners can explicitly begin Stage 2 before completing Stage 1, with no automatic completion or enrollment. Stage 3 remains gated. The earlier-stage lock description below is historical where it contradicts this policy.

## 1. Goal

Present the ML Engineer learning path as one program with three sequential stages:

1. Stage 1 — Data Foundations (existing course ID: ml-foundations).
2. Stage 2 — Classical ML (planned course ID: ml-classical).
3. Stage 3 — Deep Learning & ML Engineering (planned course ID: ml-engineering).

The learner should not see future-stage lessons before reaching them. The active stage contains collapsible topic/module groups. This is a higher-level stage navigation layer, not a rewrite of lesson navigation.

## 2. Proposed learner experience

### Initial state

- The catalog shows one ML Engineer program card, not three unrelated course cards.
- Stage 1 is available and opens by default.
- Stage 2 and Stage 3 content is not rendered in the sidebar or lesson list.
- A short neutral hint may say that the next stage unlocks after completing the current one; it must not reveal future lesson contents.
- Inside Stage 1, existing module groups continue to expand/collapse. The active module opens automatically; other modules remain collapsed.

### After Stage 1 completion

- Stage 2 becomes available, but is not automatically enrolled or opened.
- Show a compact Stage 2 card with title, outcome, planned hours and a clear “Start Stage 2” action.
- Stage 3 remains hidden.
- The learner can still reopen Stage 1 and its notes/history.

### After Stage 2 completion

- Stage 3 becomes available with the same explicit start action.
- Stage 1 and Stage 2 remain accessible.
- Stage 3 lessons stay hidden until Stage 2 is complete.

### Inside an active stage

Hierarchy:

- Program: ML Engineer
  - Stage 1 / 2 / 3
    - Module accordion
      - Lesson / practice item

Only the current or unlocked stage is displayed. The active module opens automatically; the learner can manually open other modules. On mobile, keep the stage selector compact and avoid rendering multiple stages' lesson lists simultaneously.

## 3. Data model

Keep three separate course manifests so the existing Stage 1 progress keys are not migrated or reinterpreted. Add optional metadata to each course manifest:

| Field | Example | Meaning |
|---|---|---|
| track_id | ml-engineer | Groups courses into one learning program |
| stage_number | 1, 2, 3 | Stable order within the program |
| stage_title | Data Foundations | Learner-facing stage name |
| requires_course | null / ml-foundations / ml-classical | Previous stage that must be completed |

Planned course IDs:

| Stage | Course ID | Requires |
|---|---|---|
| 1 | ml-foundations | none |
| 2 | ml-classical | ml-foundations |
| 3 | ml-engineering | ml-classical |

This is metadata only; do not add empty placeholder courses with fake lessons. Actual Stage 2 and Stage 3 manifests are created when their content is reviewed.

## 4. Unlock rule

Unlock must be determined from mandatory course work, not the displayed rounded percentage.

A stage is complete when every task with optional=false in its ordered lessons has a saved task=true record. Optional practice, optional math, skipped activities, time spent, and AI-generated suggestions do not affect unlocking.

- Stage 2 unlocks only when all required Stage 1 lesson tasks are complete.
- Stage 3 unlocks only when all required Stage 2 lesson tasks are complete.
- A future stage is not auto-enrolled. The learner explicitly starts it.
- Completed earlier stages remain accessible.

Do not use the current progress percentage as the server-side condition: rounding can show 100% while a required task remains incomplete. Use the exact required-task set from the canonical course manifest.

A future revision may add a specific manually reviewed capstone gate, but it should not be introduced implicitly. This proposal uses mandatory task completion semantics and does not add an interview or extra oral defense.

## 5. Server-side enforcement

Current platform behavior to account for:

- Course manifests are canonical on the content branch and materialized by content.lock.
- /api/catalog returns summaries, while /api/content is the full-manifest endpoint.
- /api/content returns full manifests only for courses that are both server-authorized and enrolled.
- /api/catalog returns only server-authorized summaries; it omits locked stages and hides lesson previews for unlocked-but-not-enrolled tracked stages.
- POST /api/enrollments/{course_id} checks both course visibility and prerequisite authorization before enrollment.
- WorkspaceSidebar currently lists enrolled courses in a select and renders module groups from the active course.
- The current progress helper counts only non-optional lesson tasks.

The lock must not be front-end-only. A learner must not be able to enroll in Stage 2, pre-complete its task IDs, or fetch its full content by calling an API directly.

Implementation requirements:

1. Add optional track metadata validation in server/content.py. Validate positive stage_number, nonempty track_id/stage_title, unique stage numbers within a track, and a valid previous-stage dependency within the same track. Reject cycles and gaps.
2. Add one shared server-side helper that checks whether all mandatory lesson tasks in requires_course are complete for the authenticated user. Calculate it from the canonical manifest and stored task records; optional practice never counts.
3. Persist the first successful unlock in a non-destructive course_unlocks table. Unlocks are monotonic: ordinary later edits to the prerequisite manifest do not revoke a stage already unlocked. New requirements apply before the first unlock.
4. Reject attempts to mark a task complete when its ID belongs to a currently locked course. Unknown legacy state keys remain accepted for backward compatibility, but they cannot satisfy a manifest prerequisite.
5. Enforce the prerequisite in POST /api/enrollments/{course_id}; return 409 with a stable course_locked error for a known but locked stage.
6. Filter /api/content, /api/catalog, enrollment responses, chat context and insight context. The public catalog must not disclose locked stage names, counts, lesson titles or source content.
7. Keep existing non-track courses and legacy enrollment behavior unchanged.
8. Do not change existing task IDs, course IDs, progress rows or rubric records. Stage 1 stays ml-foundations.
9. Use server-authorized content as the source of truth. Offline mode may reopen previously cached authorized content, but it must not locally unlock a new stage from stale progress; refresh authorization when online.

The catalog endpoint is currently public. If track summaries are grouped there, include only public-safe metadata. Do not expose locked lesson bodies or private content to guests.

## 6. Frontend behavior

- Group catalog entries by track_id and render one program card for a track; keep ungrouped courses as current standalone cards.
- For the active track, replace the generic course select with a stage selector/list. Preserve the generic course select for non-track courses.
- Fetch the safe catalog summaries separately from enrolled full course content; merge them by course ID in the workspace.
- Render only stages returned as available by the server. Never infer unlock from a local checkbox alone.
- When Stage 2 becomes available, show its summary and explicit start action. Starting calls the enrollment endpoint, then refreshes /api/content; only after the full manifest is returned should the active course switch.
- Reuse existing module-group accordion behavior within the selected stage.
- Keep course-scoped notes, tasks, chat history, progress and URL routing unchanged.
- Add a small stage indicator to the overview (for example, “Stage 1 of 3 · Data Foundations”), without duplicating the full course title everywhere.
- Preserve browser Back/Forward and deep links. A deep link to a locked stage should return to the last accessible stage or a clear locked-state page, not silently show its content.

## 7. Tests required before merge

### Backend unit/API tests

- Stage 1 is accessible by default for the owner enrollment.
- Stage 2 enrollment is rejected while any required Stage 1 task is incomplete.
- Stage 2 enrollment succeeds when all required Stage 1 tasks are complete.
- Stage 3 remains unavailable until all required Stage 2 tasks are complete.
- Optional Stage 1 practice and optional math do not block Stage 2.
- 100% rounded progress with one required task missing does not unlock the next stage.
- Direct API access to locked course content, chat and insight context is rejected or filtered.
- An unlocked but not enrolled stage returns only a summary, not lesson bodies or task IDs.
- Locked-stage task IDs cannot be pre-completed through the state API.
- Earlier stages remain accessible after unlocking later stages.
- Courses without track metadata retain current behavior.
- Unlocks are persisted once and remain granted after later task edits or curriculum additions.
- A locked-stage task ID cannot be pre-marked through PUT /api/state/task/{id}.
- The public /api/catalog response omits all future-stage details; authenticated catalog responses include only server-authorized stages.
- A tracked course with no mandatory lesson tasks is rejected.
- Invalid metadata (duplicate stage, missing dependency, cycle, cross-track dependency) fails validation.

### Frontend/E2E tests

- Initial catalog renders one ML Engineer program, Stage 1 active, future stage contents hidden.
- Stage 1 modules expand/collapse and active module opens.
- After server-authorized completion, Stage 2 appears with a start action; Stage 3 remains hidden.
- After Stage 2 completion, Stage 3 appears.
- Switching stages preserves each course's progress, notes, chat and route.
- Mobile navigation remains usable.
- Offline cached access does not create a new unlock.

## 8. Release order

1. Finalize and review Stage 2 lesson manifest.
2. Agree Stage 3 minimum scope and create its real manifest only when ready.
3. Add track metadata to Stage 1 without changing its ID or task IDs.
4. Implement backend unlock validation and tests.
5. Implement catalog grouping and stage navigation.
6. Add E2E tests, run frontend/backend CI and verify an existing Stage 1 account's progress is unchanged.
7. Update content.lock only to the explicitly reviewed content commit.
8. Publish only after owner approval. No automatic deployment.

## 9. Explicit non-goals

- No single combined course that renames Stage 1 or migrates progress.
- No fake Stage 2/3 placeholder lessons.
- No unlock based on time spent, AI mentor feedback, optional tasks or rounded progress.
- No automatic enrollment in the next stage.
- No mock interview or oral defense as a navigation prerequisite.
- No runtime code change in this design-only PR.
