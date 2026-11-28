# Kanso (簡素) — Simplicity & Flow

> *Kanso* (簡素) is a Japanese Zen principle meaning **simplicity** and **the elimination of clutter**.

**Kanso** is a minimalist, distraction-free Kanban task manager built with React, Vite, and Tailwind CSS. Designed for instant usability without accounts or backend overhead, it combines clean component architecture, responsive design, and automatic browser persistence.

**Live Application:** [https://kanso-gamma.vercel.app](https://kanso-gamma.vercel.app)

---

## Key Features

- **Full Task Lifecycle (CRUD):** Create tasks via a controlled input form, edit task titles inline (via double-click or the edit button), and delete completed or unwanted items.
- **Three-Stage Kanban Workflow:** Move tasks seamlessly across **To Do**, **In Progress**, and **Done** columns using contextual directional controls.
- **Zero-Friction Local Persistence:** Automatically synchronizes board state with the browser's `localStorage` (`kanso-board-tasks`) using lazy initialization and defensive `try/catch` error handling.
- **Clean Onboarding & Live Feedback:** Initializes with an empty board (`No tasks yet` placeholders) for first-time visitors and updates column task counters in real time.
- **Custom Brand Identity & Responsive UI:** Features custom SVG iconography, a responsive header layout, and a centered board view with horizontal scrolling on mobile viewports.

---

## Architecture & Data Flow

Kanso follows a unidirectional data flow with a single source of truth:

- **`App.jsx` (State & Persistence Layer):** Holds the master `tasks` array in React state, exposes pure state-transition handlers (`handleAddTask`, `handleEditTask`, `handleDeleteTask`, `handleMoveTask`), and syncs changes to `localStorage`.
- **`Header.jsx` (Brand & Input Layer):** Displays the custom SVG emblem, brand typography, current release badge, and a controlled form preventing empty submissions.
- **`Column.jsx` (Filtering & Layout Layer):** Filters tasks by status, renders live item counters, and displays empty-state indicators when a column has zero tasks.
- **`TaskCard.jsx` (Presentation & Interaction Layer):** Manages local inline-editing state (`isEditing`) and renders context-aware directional move buttons based on column boundaries.

### Task Data Model

Each task object stored in state and serialized to `localStorage` follows a minimal schema:

```json
{
  "id": 1732831200000,
  "title": "Ship Kanso v1.1.0",
  "status": "done"
}
```

---

## Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Library** | React (`useState`, `useEffect`) | Declarative component rendering and state management |
| **Styling** | Tailwind CSS | Utility-first responsive dark theme (`slate` palette) |
| **Build Tool** | Vite | Fast local development server and optimized production bundling |
| **Code Quality** | ESLint | Static code analysis enforced on every commit |
| **CI/CD** | GitHub Actions | Automated lint and production build checks on Pull Requests |
| **Hosting** | Vercel | Continuous deployment directly from the `main` branch |

---

## Project Structure

```text
kanso/
├── .github/
│   └── workflows/
│       └── ci.yml             # Automated CI pipeline (npm ci, lint & build)
├── public/
│   └── images/
│       └── favicon.svg        # Custom SVG brand icon & browser tab favicon
├── src/
│   ├── components/
│   │   ├── Column.jsx         # Column container, counter badge & empty state
│   │   ├── Header.jsx         # Brand header, version badge & controlled form
│   │   └── TaskCard.jsx       # Task card, inline edit mode & move controls
│   ├── App.jsx                # Root state management & localStorage sync
│   ├── index.css              # Tailwind CSS entry point
│   └── main.jsx               # React DOM mount
├── index.html                 # HTML entry point, title & favicon configuration
├── LICENSE                    # Apache License 2.0
└── package.json               # Project metadata, dependencies & scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended) and **npm**

### Local Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Massyl-SAIB/kanso.git](https://github.com/Massyl-SAIB/kanso.git)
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

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server with Hot Module Replacement |
| `npm run lint` | Runs ESLint across the codebase to catch syntax and style issues |
| `npm run build` | Compiles and bundles the application for production into `dist/` |
| `npm run preview` | Previews the production build locally |

---

## Engineering Practices & Changelog

- **Git Workflow:** Every feature, fix, and documentation update is developed on an isolated branch (`feat/`, `fix/`, `refactor/`, `docs/`, `chore/`) and merged via Pull Request after passing CI checks.
- **Semantic Versioning (`SemVer`):**
  - **`v0.1.0`** — Project scaffolding, Tailwind CSS setup, and GitHub Actions CI pipeline
  - **`v0.2.0`** — Dynamic task CRUD operations and multi-column status transitions
  - **`v0.3.0`** — Component modularization (`Header`, `Column`, `TaskCard`) and `localStorage` persistence
  - **`v1.0.0`** — Initial public release, Apache 2.0 licensing, and Vercel deployment
  - **`v1.0.1`** — Centered board layout and clean empty-state initialization
  - **`v1.1.0`** — Custom SVG brand identity, browser favicon, and responsive header layout

---

## License

This project is licensed under the **Apache License 2.0** — see the [LICENSE](./LICENSE) file for full details.