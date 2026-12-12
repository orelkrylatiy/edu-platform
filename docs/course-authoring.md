# Course authoring guide

Start with the agreed learning goals and source list, not an arbitrary number of lessons or tasks. Keep the public curriculum in the content branch; personal progress stays in SQLite. The technical manifest contract and release workflow are in [content.md](content.md). The content branch AGENTS.md is the editorial checklist.

## Design
1. Define the stage outcome and entry prerequisites. Select only the source sections required for that outcome, and estimate realistic time. Prefer open original materials, direct links and exercises with clear feedback; do not replace usable agreed sources merely because another source looks attractive.
2. Order lessons by prerequisites, not platform chapter counts. Keep foundational theory beside original practice. Required tasks define the core progress; mark genuinely optional revision, interview drills and extension work optional. Put required projects in lessons, not optional practice.
3. For each task record a direct link to the original exercise or exact section, its scope and acceptance criterion. Do not invent tasks to pad the course or duplicate the same task across platforms. For inaccessible sources document the reason for an agreed replacement; verify the actual contents and difficulty.
4. Place elective practice after the relevant lesson using route_after. At the same anchor, array order is execution order. Use the same activity in the route and catalog. Use reuse_task_id only for a documented single-task analogue from an earlier lesson; the checked original suppresses the repeat recommendation, not a second completion. Reserve and reference work may be catalog-only. Skip is reversible and separate from mastery.
5. Keep projects and mock reviews tied to completed source work. Avoid generated filler, gratuitous reports, guessed exercise letters and new theory that belongs in a later stage.

## Review and release
- Pass 1: compare to agreed outcomes, existing sources, scope and prerequisites.
- Pass 2: open every source and inspect actual exercises, exact section numbers, access, difficulty, and overlaps. Record limitations separately; a public page does not prove interactive execution or access from the learner's network.
- Pass 3: re-read all learner-facing content, check direct links, task IDs, route anchors, optionality, no false equivalence, guide/manifest synchronization and unchanged unrelated content. Retain stable IDs for the same work; new IDs for materially different work. Do not auto-transfer completion.
- Validate the content manifest, test the exact pinned revision and obtain owner approval before publishing. No deployment without explicit authorization. A green CI is not evidence that the learning content itself has been reviewed.

## Stage 1 example
Python → optional algorithm practice and Python mock → NumPy/pandas → optional data mock → SQL → optional SQL mock → statistics → Git and original Adult EDA → optional final mock and math for stage 2. Reserve stays in the practice catalog. The core path remains independent of elective completion. Use the actual IDs from the JSON, not these display labels.
