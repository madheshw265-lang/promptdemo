import { useState } from 'react';
import { SUGGESTED_SUBJECTS } from '../data/sampleTasks';
import { getRelativeDateInputValue } from '../utils/dateUtils';

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [deadline, setDeadline] = useState(() => getRelativeDateInputValue(1));
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedSubject = subject.trim();

    if (!trimmedTitle) {
      setError('Please enter a study task description.');
      return;
    }
    if (!trimmedSubject) {
      setError('Please enter or select a subject.');
      return;
    }
    if (!deadline) {
      setError('Please choose a deadline date.');
      return;
    }

    onAddTask({
      title: trimmedTitle,
      subject: trimmedSubject,
      deadline,
    });

    setTitle('');
    setSubject('');
    setDeadline(getRelativeDateInputValue(1));
    setError('');
  };

  return (
    <section className="card form-card" aria-labelledby="add-task-heading">
      <div className="card-heading-row">
        <h2 id="add-task-heading" className="section-title">
          Add a Study Task
        </h2>
        <span className="section-hint">Stay ahead of upcoming due dates</span>
      </div>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field form-field-full">
            <label htmlFor="task-title" className="field-label">
              Task
            </label>
            <input
              id="task-title"
              type="text"
              className="text-input"
              placeholder="e.g., Read Chapter 5 & summarize key formulas"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              maxLength={140}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="task-subject" className="field-label">
              Subject
            </label>
            <input
              id="task-subject"
              type="text"
              list="subject-suggestions"
              className="text-input"
              placeholder="e.g., Physics"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (error) setError('');
              }}
              maxLength={48}
              required
            />
            <datalist id="subject-suggestions">
              {SUGGESTED_SUBJECTS.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </div>

          <div className="form-field">
            <label htmlFor="task-deadline" className="field-label">
              Deadline
            </label>
            <input
              id="task-deadline"
              type="date"
              className="text-input"
              value={deadline}
              onChange={(e) => {
                setDeadline(e.target.value);
                if (error) setError('');
              }}
              required
            />
          </div>
        </div>

        <div className="quick-subjects" aria-label="Quick subject picks">
          <span className="quick-label">Quick pick:</span>
          <div className="quick-chips">
            {SUGGESTED_SUBJECTS.map((item) => {
              const isSelected = subject.trim().toLowerCase() === item.toLowerCase();
              return (
                <button
                  key={item}
                  type="button"
                  className={`subject-chip ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => {
                    setSubject(item);
                    if (error) setError('');
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="btn-icon"
              aria-hidden="true"
            >
              <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
            </svg>
            Add Study Task
          </button>
        </div>
      </form>
    </section>
  );
}
