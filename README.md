# Kanso (簡素) — Minimalist Kanban Board

**Kanso** (*簡素*, a Japanese Zen principle meaning *simplicity* and *elimination of clutter*) is a distraction-free Kanban task manager built with React, Vite, and Tailwind CSS. It focuses on clean state management, modular component architecture, and persistent client-side storage without unnecessary external dependencies.

## Features

- **Full Task CRUD:** Create new tasks, edit titles inline (via double-click or the edit button), and delete completed or unwanted items.
- **Workflow Progression:** Move tasks seamlessly across **To Do**, **In Progress**, and **Done** columns using accessible directional controls.
- **Automatic Persistence:** Synchronizes board state with the browser's `localStorage` using lazy initialization and defensive error handling.
- **Live Feedback:** Real-time task counters per column and clean empty-state placeholders.
- **Responsive Dark UI:** Minimalist dark interface styled with Tailwind CSS.

## Tech Stack

- **Frontend:** React (`useState`, `useEffect`)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **CI/CD:** GitHub Actions (automated linting and production build verification on every Pull Request)

## Project Structure

```text
kanso/
├── .github/
│   └── workflows/
│       └── ci.yml             # Automated CI pipeline (lint & build)
├── src/
│   ├── components/
│   │   ├── Column.jsx         # Column layout, counter badge & empty state
│   │   ├── Header.jsx         # Application header & controlled task input
│   │   └── TaskCard.jsx       # Task card, inline edit mode & move actions
│   ├── App.jsx                # Root state management & localStorage sync
│   ├── index.css              # Tailwind CSS configuration
│   └── main.jsx               # React entry point
├── index.html
└── package.json
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Massyl-SAIB/kanso.git
   cd kanso
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Engineering Practices

- **Branching Strategy:** Isolated feature, refactor, style, and documentation branches merged via Pull Requests.
- **Continuous Integration:** Every push and Pull Request to `main` triggers an automated GitHub Actions check (`npm ci`, ESLint, and Vite build).
- **Versioning:** Follows Semantic Versioning (`SemVer`) milestones from `v0.1.0` to `v0.3.0` (actively preparing `v1.0.0`).

## License

This project is licensed under the **Apache License 2.0** — see the [LICENSE](./LICENSE) file for details.