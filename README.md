# TaskFlow

TaskFlow is a focused Kanban-style project board for organizing day-to-day work. It runs entirely in the browser: tasks and the selected theme are saved to `localStorage`, with no account or backend required.

## Features

- Three workflow columns: To Do, In Progress, and Done
- Create, edit, and delete tasks with title, description, priority, due date, status, and tags
- Drag tasks between columns and reorder them with mouse or keyboard
- Search titles and filter by priority or tag
- Overdue task highlighting and live task counts
- Board statistics for total, completed, and overdue work
- Light and dark themes that persist between visits
- Keyboard-friendly task dialog, visible focus states, validation, and delete confirmation
- Responsive layout that stacks columns on narrow screens

## Tech stack

- React 18 and JavaScript
- Vite
- Plain CSS with custom properties
- `lucide-react`
- `@hello-pangea/dnd`
- Browser `localStorage`

## Screenshots

Add captures to `/screenshots/` when available:

- Light mode: `screenshots/light-mode.png`
- Dark mode: `screenshots/dark-mode.png`
- Mobile view: `screenshots/mobile-view.png`

## Setup

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it locally with `npm run preview`.

## Folder structure

```text
src/
  components/    Board, columns, task cards, modal, filters, stats, theme toggle
  data/          Example tasks shown on the first visit
  hooks/         localStorage and task state
  App.jsx        Page layout and connections between components
  main.jsx       React entry point
  styles.css     Theme variables, layout, and responsive styles
index.html       Vite document shell
screenshots/     Placeholder capture list for light, dark, and mobile views
vite.config.js   Vite and React plugin setup
```

## Deployment notes

- **Vercel:** Import the repository and use the default Vite settings (`npm run build`, output directory `dist`).
- **GitHub Pages:** Set `base` in `vite.config.js` to `'/<repository-name>/'` before building, then publish the `dist` directory with Pages or a deployment workflow. For a user or organization site at the root domain, use `'/'`.

## Future improvements

- Add workspaces and team collaboration
- Add recurring tasks and reminders
- Add board export and import
- Add configurable columns and keyboard shortcut help
