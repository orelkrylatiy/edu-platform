# Agent instructions
Keep IDs stable, private learning data out of git, credentials server-side, and AI output separate from confirmed mastery. Add tests for changes. Run frontend lint, formatter, tests/build and Python lint, formatter and pytest. Do not auto-deploy without configured HTTPS and explicit owner authorization. Do not copy the private Wiki into this public repository.

Course authoring belongs to the `content` branch; see `docs/content.md` for the contract and publishing instructions. Do not edit generated `content/courses` or `content/system-analyst` in main. Update `content.lock` only to an explicitly reviewed content commit, run `python scripts/materialize_content.py` and validate before tests/build. Never publish drafts or private learner data.
