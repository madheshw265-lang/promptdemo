export default function Header({ totalCount, completedCount, pendingCount }) {
  const completionPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="app-header">
      <div className="brand-row">
        <div className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6.5A2.5 2.5 0 0 1 6.5 4H19v15.5a.5.5 0 0 1-.5.5H6.5A2.5 2.5 0 0 1 4 17.5v-11Z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9h7M8 13h4" />
          </svg>
        </div>
        <div>
          <h1 className="app-title">StudyBuddy</h1>
          <p className="app-subtitle">Plan subjects, track deadlines, and stay on pace.</p>
        </div>
      </div>

      <section className="progress-card" aria-label="Study progress summary">
        <div className="progress-header">
          <span className="progress-label">
            <strong>{completedCount}</strong> of <strong>{totalCount}</strong>{' '}
            {totalCount === 1 ? 'task' : 'tasks'} completed
          </span>
          <span className="progress-badge">{completionPct}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={completionPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
        >
          <div className="progress-fill" style={{ width: `${completionPct}%` }} />
        </div>
        <div className="progress-stats">
          <span>{pendingCount} pending</span>
          <span>•</span>
          <span>{completedCount} completed</span>
        </div>
      </section>
    </header>
  );
}
