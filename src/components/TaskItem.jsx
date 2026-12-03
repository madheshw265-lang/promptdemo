import { getSubjectStyle } from '../data/sampleTasks';
import { formatDeadlineDate, getDeadlineStatus } from '../utils/dateUtils';

export default function TaskItem({ task, onToggleComplete, onDeleteTask }) {
  const subjectStyle = getSubjectStyle(task.subject);
  const deadlineStatus = getDeadlineStatus(task.deadline, task.completed);

  return (
    <li className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <button
        type="button"
        className={`task-checkbox ${task.completed ? 'is-checked' : ''}`}
        onClick={() => onToggleComplete(task.id)}
        aria-label={
          task.completed
            ? `Mark "${task.title}" as pending`
            : `Mark "${task.title}" as completed`
        }
        aria-pressed={task.completed}
      >
        {task.completed && (
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42 0L3.29 9.254a1 1 0 1 1 1.415-1.414l4.045 4.045 6.54-6.59a1 1 0 0 1 1.414-.005Z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </button>

      <div className="task-body">
        <div className="task-top-row">
          <p className="task-title">{task.title}</p>
        </div>

        <div className="task-meta">
          <span
            className="subject-badge"
            style={{
              backgroundColor: subjectStyle.bg,
              color: subjectStyle.text,
              borderColor: subjectStyle.border,
            }}
          >
            {task.subject}
          </span>

          <span className="deadline-date">
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z"
                clipRule="evenodd"
              />
            </svg>
            {formatDeadlineDate(task.deadline)}
          </span>

          {deadlineStatus.label && (
            <span className={`urgency-pill tone-${deadlineStatus.tone}`}>
              {deadlineStatus.label}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDeleteTask(task.id)}
        aria-label={`Delete "${task.title}"`}
        title="Delete task"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </li>
  );
}
