# Agent instructions
Keep IDs stable, private learning data out of git, credentials server-side, and AI output separate from confirmed mastery. Add tests for changes. Run frontend lint, formatter, tests/build and Python lint, formatter and pytest. Do not auto-deploy without configured HTTPS and explicit owner authorization. Do not copy the private Wiki into this public repository.

Course authoring belongs to the `content` branch; see `docs/content.md` for the contract and publishing instructions. Do not edit generated `content/courses` or `content/system-analyst` in main. Update `content.lock` only to an explicitly reviewed content commit, run `python scripts/materialize_content.py` and validate before tests/build. Never publish drafts or private learner data.

For every course change follow the source-first editorial gate in content/AGENTS.md (content branch). Existing curriculum and original sources take priority; no generated filler, guessed exercise IDs or invented assignments. Require a three-pass review of source links, exact exercise scope, prerequisites, duplicates and learner-facing text. Record verification limits outside lessons. Check the exact content revision with CI before owner-approved publication.

For new or revised courses, read `docs/course-authoring.md` and the content branch editorial gate. Design the route around prerequisites and original source exercises; optional anchored practice uses `route_after`, not duplicate lessons. Do not copy completion records or make optional activities block core progress.

Place topic-specific practice immediately after the relevant lesson rather than collecting unrelated exercises at block end. Do not render the same practice activity twice in the course sidebar; the separate Practice tab remains the catalog. Keep block-level mocks and prerequisite-based cumulative work together. Ensure recommendation respects prerequisites and equivalent completed tasks.

Do not require duplicate submissions or formal defenses of already accepted exercises; use concrete existing evidence for rubric levels. Do not invent replacements to pad a route. Keep retired completion and rating records isolated; do not transfer scores to new criteria.

Audit practical coverage and time budget, not quantity. Use representative original exercises for identified gaps and cumulative source tasks; defer depth to projects and later stages. Verify current APIs and prerequisites.
