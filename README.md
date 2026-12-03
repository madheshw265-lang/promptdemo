# StudyBuddy

StudyBuddy is a responsive, mobile-friendly study task planner built with **React** and **Vite**. It helps students organize coursework by subject and deadline, track completion progress, and focus on what needs to get done next.

## Features

- **Add Study Tasks**: Create tasks with a title, subject (with quick-pick suggestions or custom entry), and deadline date.
- **Mark Tasks Completed**: Toggle tasks between pending and completed with instant progress bar updates.
- **Filter Tasks**: Switch effortlessly between **All**, **Pending**, and **Completed** views with live task counts.
- **Smart Deadline Badges**: Highlights overdue tasks, tasks due today, upcoming deadlines, and completed items.
- **Sample Data & Local Persistence**: Loads pre-populated sample study tasks on first launch and saves your changes automatically in `localStorage` (with a one-click **Reset sample tasks** option).
- **Responsive Design**: Clean, modern card layout tailored for both mobile phones and desktop screens.

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- Modern CSS (responsive flexbox/grid, custom properties)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm (included with Node.js)

### Run Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

### Other Scripts

- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run `oxlint` to check for code issues

## Project Structure

```text
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── FilterTabs.jsx
│   │   ├── Header.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskItem.jsx
│   ├── data/
│   │   └── sampleTasks.js
│   ├── utils/
│   │   └── dateUtils.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js
```
