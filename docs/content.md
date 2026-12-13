# Learning Workspace content contract — v1

The learning platform is **content-as-code**. Runtime user state belongs to SQLite,
while courses and source documents belong to Git. These must never be mixed.

## Authoring and publishing

The canonical source is the [content branch](https://github.com/orelkrylatiy/edu-platform/tree/content), not main. The application pins a reviewed commit in `content.lock`; CI and manual deploy materialize only the public courses and SA sources. Drafts never enter the runtime.

```sh
git fetch origin
git worktree add ../edu-materials content
# edit ../edu-materials/content/courses/<slug>.json, commit on content
# after review, update content.lock in the application branch to the full content commit SHA
python scripts/materialize_content.py
python -m scripts.validate_courses
pytest
```

If no local content branch exists, use `git worktree add -b content ../edu-materials origin/content`. The materializer replaces only generated public directories, preserving `content/private`. Do not edit those generated copies. The pinned revision changes only via review/PR; content commits alone do not deploy. A plain Git checkout needs materialization before running tests, Uvicorn or Docker.

## Standard course manifest

Add `content/courses/<slug>.json` in the content worktree. The loader validates unique IDs across
courses, lessons, practice activities, documents, and tasks. Example:

```json
{
  "id": "my-course",
  "title": "My Course",
  "description": "A course with practical evidence",
  "skills": ["HTTP", "SQL"],
  "lessons": [
    {
      "id": "my-course-01",
      "title": "HTTP methods",
      "module": "API",
      "kind": "day",
      "minutes": 60,
      "body": "## Objective\nExplain idempotency.\n\n[MDN](https://developer.mozilla.org/)",
      "tasks": [
        {
          "id": "my-course-01-task-01",
          "text": "Explain PUT versus POST, then save your own answer.",
          "type": "practice",
          "optional": false
        }
      ]
    }
  ],
  "practice": [
    {
      "id": "my-course-practice-01",
      "title": "Design an endpoint",
      "module": "Lab",
      "kind": "practice",
      "group": "case",
      "minutes": 45,
      "body": "Describe edge cases and the retry contract.",
      "tasks": [
        {
          "id": "my-course-practice-01-task-01",
          "text": "Draft your contract.",
          "type": "practice",
          "optional": false
        }
      ]
    }
  ],
  "documents": [
    {
      "id": "my-course-reference",
      "title": "Reference guide",
      "body": "# Reference\nFull markdown source",
      "source": "https://example.org/reference",
      "read_only": true
    }
  ],
  "rubric": [
    { "id": "my-course-rubric-01", "title": "Correct contract", "max": 2 }
  ]
}
```

`lessons` are ordered; `practice`, `documents` and `rubric` are optional.
Use valid Markdown for `body` and `text`. External links keep their original URLs.
Lessons are not limited to 30 days. The UI may add further block types later
without migrating existing progress.

**ID stability is non-negotiable.** IDs are data keys, not display labels.
Renaming a lesson must not rename its ID. Completion, note, answer and chat
history are persisted under these keys. Never reuse a deleted ID for new content.
Source version changes should use explicit migrations for reordered tasks.

## System Analyst source-of-truth adapter

We transferred **exactly three educational files** from the private Wiki.
They now live at:

- `content/system-analyst/source/roadmap.md`
- `content/system-analyst/source/practice-lab.md`
- `content/system-analyst/source/scorecard.md`

The raw Markdown files were copied without trimming or rewriting their
source. They still carry `provenance: ai-assisted` and `reviewed: false`.
Only these selected educational documents were copied. **No unrelated
private Wiki files, contacts, personal work history or vault exports.**

`server/course_import.py` builds the platform course from these sources on
each content request. The original `content/courses/system-analyst.json` is
a **legacy fallback demo** only when the source documents are absent.
The manifest opts into `source_adapter: system-analyst-v1`; generic courses do not depend on filenames or this adapter. The loader gives precedence to `content/private/system-analyst.json` for a
private override. Avoid editing both the public fallback and source files.

The adapter enforces 30 days, 119 roadmap checkboxes, 13 source Practice Lab
checkboxes, and eight Scorecard rubric criteria. Order Management, diagnostic
hints, unfamiliar cases, complete original links and explanatory paragraphs
remain in the three source documents. Extra “complete this section” tasks for
non-checkbox Lab sections are explicitly marked `origin: "derived"`.

Platform IDs stay `sa-01` … `sa-30` so existing lesson notes survive.
Old **demo checklist** keys are not equated with real educational work and are
intentionally not marked as complete. Current real tasks use positional
`sa-01-task-01` IDs: avoid inserting/reordering old checkboxes without a
planned data migration. Practice IDs are based on section titles.

## Updating from the private Wiki

Edit the Markdown sources in the content worktree, or synchronize the three exact files explicitly into a materialized local working copy:

```sh
python -m scripts.sync_system_analyst /path/to/ObsidianVault
python -m scripts.sync_system_analyst /path/to/ObsidianVault --apply
python -m scripts.validate_courses
pytest tests/test_course_import.py
```

The first command is a read-only validation/diff summary. `--apply`
explicitly overwrites the three public course copies. **Inspect the diff**
before copying the reviewed files into the content worktree and committing there. Do not commit generated copies on main. Confirm that the new text is safe to publish in a public GitHub repository. Reset personal checked boxes before publishing. The source adapter fails on unexpected structural
changes rather than silently dropping content.

Any document title or ID in the current course is resolvable as an in-app Obsidian link. Optional `document_links` maps external Wiki titles to HTTP(S) URLs. The SA adapter declares the roadmap's `[[Interview Preparation Plan]]` link goes back to
your **private** Wiki and requires your GitHub authorization; its content
is not copied. External HTTP links are untouched. In-app source documents
render headings, GFM tables, links and collapsible `<details>` hints.
Remote inline images are deliberately not downloaded automatically.

## Validation and provenance

All courses are checked by `server/content.py`; source-specific constraints
are enforced in `server/course_import.py`. `tests/test_course_import.py`
guards the critical counts and source preservation. Review linked resources
for freshness as a separate editorial task; content import is lossless but
does not claim every third-party URL is still live.

The full course is substantial source material, not a claim that every lesson
has been independently pedagogically validated. Editing the curriculum or
adding learning exercises should preserve its original framing and be clearly
labelled as additional material.

The runtime's v1 structure is fixed: ordered lessons, Markdown and tasks, optional practice/documents/rubric. It is not a generic block editor; new interactive types require code. The optional `default_enrollment: true` flag selects the initial owner course only when no enrollment exists. Course-specific practice introductions can be supplied as `practice_description`; document references remain available through in-lesson links without a separate library sidebar.

## Integrated study route (optional extension)

Practice activities can declare `"route_after": "existing-lesson-id"`. They appear immediately after that lesson, in their order in the practice array. Every integrated practice task must be optional: required tasks belong in ordered lessons and are counted in core progress. Activities without an anchor remain catalog-only. Existing courses without anchors retain their original navigation. The same practice ID is used in the route and catalog; notes, answers, and chat are shared. For single-task optional practice, `reuse_task_id` may reference a documented analogous task in a lesson at or before the anchor. A checked earlier task suppresses the repeat recommendation but does not check the practice task. A skipped elective is persisted separately as a boolean under `settings:route-skip:<activity-id>`, reversible from the practice page. Skip does not count as completion. No migration of task records is required. See [course authoring guide](course-authoring.md).

Place each elective after the earliest relevant prerequisite topic; batch only cumulative work or next-stage preparation. For integrated courses, do not repeat the practice list below the route in the sidebar: the standalone Practice tab is the catalog, including unanchored activities. Legacy courses without anchors retain their separate sidebar list. The recommendation engine only suggests anchored activities after the anchor lesson is complete, including optional-only review lessons; manual navigation is unrestricted.

Optional evidence-rubric metadata: `rubric_title` (nonempty string), `rubric[].levels` (three nonempty descriptions for 0, 1, 2) and `skill_scale` (five descriptions for 0–4). Legacy courses may omit them. The canonical rating record ID is `<course-id>:<criterion-id>`; read legacy unscoped ratings only if no scoped rating exists. New semantic criteria require new IDs; no old grades are copied. Assess existing outputs, never require an extra oral defense merely for a rating.
