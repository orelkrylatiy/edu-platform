# Frontend module boundaries

The browser entry point in `src/main.jsx` only mounts the application and its styles.

- `App.jsx` owns sign-in, session, and offline-entry flow.
- `Workspace.jsx` owns workspace state, effects, and orchestration.
- `features/workspace/` contains navigation, page outlet, chat panel, and shared context.
- `app/runtime.js` contains URL routing, local-storage, API, timer-audio, and legacy-migration primitives.
- `app/markdown.js` contains pure Markdown/wiki-link helpers; `components/Markdown.jsx` owns React rendering.
- `components/WorkspacePrimitives.jsx` contains reusable dialog, resize, page-title, and editor components.
- `styles/` contains ordered CSS slices imported by `style.css`.

Pure runtime and Markdown behavior is covered by Node's built-in test runner. Existing learning, sync, and offline tests remain in the same test command. Run `npm test`, `npm run lint`, `npm run format:check`, and `npm run build` before merging.
