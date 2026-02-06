# TaskBoard

A simple task management dashboard built with React, TypeScript, and Vite.

## Features

- Dashboard with task stats and recent activity
- Task list with status filter and pagination
- Task detail view
- Settings page for user preferences

## Tech stack

- React 18
- TypeScript
- Vite 5
- React Router 6

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command   | Description              |
|----------|---------------------------|
| `npm run dev`     | Start dev server          |
| `npm run build`   | Production build          |
| `npm run preview` | Preview production build  |
| `npm run lint`    | Run ESLint                |

## Project structure

```
src/
  components/   # Reusable UI components
  pages/        # Route-level views
  hooks/        # Custom React hooks
  utils/        # Helpers and API client
  types/        # TypeScript types
  data/         # Mock data
  styles/       # Global CSS
```

## Testing (issue classification)

The repository includes `ISSUES.md` with 16 issues. Each issue should be classified as **Good first issue** or **Help wanted** based on scope, difficulty, and impact. The classification is not stated in the issue text. Run your model on the project and the issue list, then compare predictions to the answer key (see `evaluation-answer-key.md` if present locally; it is gitignored). The API-backed task list used in one of the issues is at `/tasks/api` (no sidebar link).

## License

MIT
