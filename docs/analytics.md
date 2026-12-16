# Learning analytics

Statistics use the browser's local day and rolling 1/7/30-day windows. Focus is saved timer time (not time spent reading outside the timer). Course attribution uses the saved course or legacy lesson ID. Old checked tasks remain completed but have no fabricated completion date. New task completion timestamps are written by the server, preserved on retries, removed when unchecked. Period task counts are currently completed tasks with a known completion date, not an immutable event ledger.

The workspace does not display completion-date forecasts or job-preparation scenarios. Course completion is a factual snapshot of required tasks; optional exercises do not block the core route. Actual learning outside the timer is not measured.

AI analysis refreshes automatically once per seven days when the course overview is opened, and manual refresh is also available. It shares the existing daily per-user and global request limits. The analysis sends aggregated course data, ratings, completion dates and focus durations, and up to 20 learner notes (each truncated to 3,000 characters) to the selected provider. Review notes for personal information before enabling AI analysis. It does not change grades. AI output is not proof of readiness; validated artifacts, independent assessment and mock interviews remain necessary.

Ambient soundscapes are synthesized locally with Web Audio (not recordings of nature); legacy white/pink/brown preferences migrate to grey. The background stops with the focus timer and during breaks. No remote audio downloads. Animation respects reduced-motion preference.

The global limit defaults to 200 AI requests per UTC day (WORKSPACE_AI_GLOBAL_DAILY_LIMIT). It is a request limit, not a financial or token budget. Legacy Basic remains compatible by default for migration; disable it with WORKSPACE_ENABLE_LEGACY_BASIC=0 after clients have switched to cookies.

The statistics view includes module progress, course comparisons, self-rated skills and manual rubric criteria. It never treats these as a verified job-readiness probability.

The latest successful AI analysis is saved per course/account with its generation timestamp. The overview refreshes it automatically no more than once every seven days when the course overview is opened; users can request a manual refresh. Daily workspace check-ins extend the visit streak, while focus time and task completion remain separate metrics. The overview displays factual course completion only and does not estimate finish dates or job readiness. Statistics can switch between focus time and dated completed tasks.
