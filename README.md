# StudyBuddy

StudyBuddy is a responsive, mobile-friendly study task planner built with **React**, **Vite**, **Node.js**, and **Express**, configured for deployment to **Google Cloud Run**. It helps students organize coursework by subject and deadline, mark tasks as completed, and filter across **All**, **Pending**, and **Completed** views.

## Features

- **Add Study Tasks**: Create tasks with a title, subject (with quick-pick suggestions or custom entry), and deadline date.
- **Mark Tasks Completed**: Toggle tasks between pending and completed with instant progress bar updates.
- **Filter Tasks**: Switch effortlessly between **All**, **Pending**, and **Completed** views with live task counts.
- **Smart Deadline Badges**: Highlights overdue tasks, tasks due today, upcoming deadlines, and completed items.
- **Sample Data & Local Persistence**: Loads pre-populated sample study tasks on first launch and saves changes in `localStorage` (with a one-click **Reset sample tasks** option).
- **Cloud Run Ready**: Serves the production Vite build via Express (`server.js`), listens on `process.env.PORT` (defaulting to `8080`), exposes a `/health` endpoint, handles `SIGTERM` gracefully, and includes a multi-stage `Dockerfile`.

## Tech Stack

- **Frontend**: [React](https://react.dev/) + [Vite](https://vite.dev/)
- **Backend / Static Server**: [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/)

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or newer recommended)
- npm (included with Node.js)

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development mode (Vite HMR)

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

### 3. Build and run the production Express server locally

```bash
npm run build
npm start
```

By default, the Express server listens on `http://localhost:8080` (or the `PORT` environment variable if set). A health check endpoint is available at `GET /health`.

### Other Scripts

- `npm run build` — Build the production React bundle into `dist/`
- `npm start` — Start the Express server (`node server.js`) serving `dist/`
- `npm run lint` — Run `oxlint` to check for code issues
- `npm run preview` — Preview the Vite build using Vite's built-in preview server

## Deploy to Google Cloud Run

### Prerequisites

1. A Google Cloud project with billing enabled.
2. [Google Cloud CLI (`gcloud`)](https://cloud.google.com/sdk/docs/install) installed and authenticated:

   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

3. Enable the required APIs:

   ```bash
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   ```

### Deploy directly from source

From the repository root, run:

```bash
gcloud run deploy studybuddy \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

Cloud Build uses the included `Dockerfile` to install dependencies, run `npm run build`, and start the Express server with `npm start`. Cloud Run automatically sets `PORT` at runtime, and `server.js` falls back to `8080` when `PORT` is unset.

### (Optional) Test the Docker container locally

```bash
docker build -t studybuddy .
docker run -p 8080:8080 studybuddy
```

Then open `http://localhost:8080` in your browser.

## Project Structure

```text
├── .dockerignore
├── .gitignore
├── .oxlintrc.json
├── Dockerfile
├── index.html
├── package.json
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── server.js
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
└── vite.config.js
```
