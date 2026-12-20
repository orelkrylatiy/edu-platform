# Learning analytics

Statistics use the browser's local day and rolling 1/7/30-day windows. Focus is saved timer time (not time spent reading outside the timer). The consecutive-day streak requires at least 1,500 saved focus seconds per browser-local day. Breaks and old workspace check-ins do not count; history is recalculated from focus records. Task activity remains a separate measure. Course attribution uses the saved course or legacy lesson ID. Old checked tasks remain completed but have no fabricated completion date. New task completion timestamps are written by the server, preserved on retries, removed when unchecked. Period task counts are currently completed tasks with a known completion date, not an immutable event ledger.

The workspace does not display completion-date forecasts or job-preparation scenarios. Course completion is a factual snapshot of required tasks; optional exercises do not block the core route. Actual learning outside the timer is not measured.

AI analysis checks automatically when the workspace opens and creates a new server-cached report no more than once every seven days. It uses course-specific focus/task data, saved course and lesson notes, and submitted answers; these are sent to the configured provider. Other-course notes are excluded. The analysis shares existing daily per-user and global request limits and does not change grades. AI output is not proof of readiness; validated artifacts, independent assessment and mock interviews remain necessary.

Ambient soundscapes are synthesized locally with Web Audio (not recordings of nature); legacy white/pink/brown preferences migrate to grey. The background stops with the focus timer and during breaks. No remote audio downloads. Animation respects reduced-motion preference.

The global limit defaults to 200 AI requests per UTC day (WORKSPACE_AI_GLOBAL_DAILY_LIMIT). It is a request limit, not a financial or token budget. Legacy Basic remains compatible by default for migration; disable it with WORKSPACE_ENABLE_LEGACY_BASIC=0 after clients have switched to cookies.

The statistics view includes module progress, course comparisons, self-rated skills and manual rubric criteria. It never treats these as a verified job-readiness probability.

The latest successful AI analysis is saved per course/account with its generation timestamp. Users can request a manual refresh. The streak increases after 25 minutes of recorded daily focus; task completion remains a separate metric. Statistics can switch between focus time and dated completed tasks.
