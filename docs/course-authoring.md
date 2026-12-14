# Course authoring guide

Start with the agreed learning goals and source list, not an arbitrary number of lessons or tasks. Keep the public curriculum in the content branch; personal progress stays in SQLite. The technical manifest contract and release workflow are in [content.md](content.md). The content branch AGENTS.md is the editorial checklist.

## Design
1. Define the stage outcome and entry prerequisites. Select only the source sections required for that outcome, and estimate realistic time. Prefer open original materials, direct links and exercises with clear feedback; do not replace usable agreed sources merely because another source looks attractive.
2. Order lessons by prerequisites, not platform chapter counts. Keep foundational theory beside original practice. Required tasks define the core progress; mark genuinely optional revision, interview drills and extension work optional. Put required projects in lessons, not optional practice.
3. For each task record a direct link to the original exercise or exact section, its scope and acceptance criterion. Do not invent tasks to pad the course or duplicate the same task across platforms. For inaccessible sources document the reason for an agreed replacement; verify the actual contents and difficulty.
4. Place elective practice immediately after the smallest relevant lesson using route_after, rather than batching unrelated exercises at the end of a block. Keep genuinely cumulative exercises, mocks and projects after their prerequisite blocks; keep next-stage preparation together when appropriate. At the same anchor, array order is execution order. Use the same activity and stable ID in the route and catalog. In an integrated course, the sidebar contains the route only: the separate Practice tab is the catalog, including reserve and reference work. Use reuse_task_id only for a documented single-task analogue from an earlier lesson; the checked original suppresses the repeat recommendation, not a second completion. Skip is reversible and separate from mastery. Do not recommend practice ahead of an unfinished prerequisite, including optional review lessons; it remains accessible via manual navigation and the catalog.
5. Keep projects and mock reviews tied to completed source work. Avoid generated filler, gratuitous reports, guessed exercise letters and new theory that belongs in a later stage.

## Review and release
- Pass 1: compare to agreed outcomes, existing sources, scope and prerequisites.
- Pass 2: open every source and inspect actual exercises, exact section numbers, access, difficulty, and overlaps. Record limitations separately; a public page does not prove interactive execution or access from the learner's network.
- Pass 3: re-read all learner-facing content, check direct links, task IDs, route anchors, optionality, no false equivalence, guide/manifest synchronization and unchanged unrelated content. Retain stable IDs for the same work; new IDs for materially different work. Do not auto-transfer completion.
- Validate the content manifest, test the exact pinned revision and obtain owner approval before publishing. No deployment without explicit authorization. A green CI is not evidence that the learning content itself has been reviewed.

## Evidence and repetition
Do not assign a second submission, oral defense, report or reserve review for work already accepted by an original exercise. Use optional AI help only on demand. A rubric describes concrete evidence from existing work, with explicit levels; it is not an extra exercise or proof of job readiness. Organize modules by actual skill and teach prerequisites before application. Preserve task IDs for unchanged work and retire superseded rubric IDs without copying ratings.

## Stage 1 example
Python basics and collections → optional Valid Parentheses and Binary Search after collection tools → remaining Python → NumPy/pandas → SQL filtering, JOIN, aggregates, subqueries, CTE and window functions → statistics → Git and original Adult EDA → visual analysis → optional math for stage 2. No duplicate exercises, mock defenses or reserve checks. Use actual IDs rather than display numbers.

## Coverage and time budget
Audit coverage of important skills, not number of exercises. Include representative application and a cumulative original exercise when appropriate. Add only work that closes an identified gap. Do not require mastery of a tool in isolation before using it in a project; defer depth until the stage that needs it. Budget actual learning time, inspect current API compatibility and source prerequisites, and keep optional work explicit. Preserve IDs for unchanged work; use new criterion IDs if rubric evidence changes.
