import { useEffect, useMemo, useState } from 'react';
import './App.css';
import FilterTabs from './components/FilterTabs';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import { createSampleTasks } from './data/sampleTasks';

const STORAGE_KEY = 'studybuddy_tasks_v1';

function loadInitialTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to sample data if storage is unavailable or corrupted
  }
  return createSampleTasks();
}

function getEmptyMessage(filter) {
  if (filter === 'pending') {
    return {
      title: 'All caught up!',
      subtitle: 'You have no pending study tasks right now.',
    };
  }
  if (filter === 'completed') {
    return {
      title: 'No completed tasks yet',
      subtitle: 'Check off a study task once you finish it to see your progress here.',
    };
  }
  return {
    title: 'No study tasks yet',
    subtitle: 'Add a task above with a subject and deadline to get started.',
  };
}

export default function App() {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  const counts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    return {
      all: tasks.length,
      pending: tasks.length - completed,
      completed,
    };
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (filter === 'pending') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      if (a.deadline !== b.deadline) {
        return a.deadline.localeCompare(b.deadline);
      }
      return b.createdAt - a.createdAt;
    });
  }, [tasks, filter]);

  const handleAddTask = ({ title, subject, deadline }) => {
    const newTask = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      subject,
      deadline,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);

    if (filter === 'completed') {
      setFilter('all');
    }
  };

  const handleToggleComplete = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const handleResetSampleData = () => {
    setTasks(createSampleTasks());
    setFilter('all');
  };

  const emptyState = getEmptyMessage(filter);

  return (
    <div className="app-shell">
      <main className="app-container">
        <Header
          totalCount={counts.all}
          completedCount={counts.completed}
          pendingCount={counts.pending}
        />

        <TaskForm onAddTask={handleAddTask} />

        <section className="card list-card" aria-labelledby="tasks-heading">
          <div className="list-header">
            <h2 id="tasks-heading" className="section-title">
              Your Study Tasks
            </h2>
            <FilterTabs
              activeFilter={filter}
              onChangeFilter={setFilter}
              counts={counts}
            />
          </div>

          {visibleTasks.length > 0 ? (
            <ul className="task-list">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleComplete={handleToggleComplete}
                  onDeleteTask={handleDeleteTask}
                />
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <div className="empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </div>
              <p className="empty-title">{emptyState.title}</p>
              <p className="empty-subtitle">{emptyState.subtitle}</p>
            </div>
          )}

          <div className="list-footer">
            <button
              type="button"
              className="text-action-btn"
              onClick={handleResetSampleData}
            >
              Reset sample tasks
            </button>

            {counts.completed > 0 && (
              <button
                type="button"
                className="text-action-btn danger"
                onClick={handleClearCompleted}
              >
                Clear completed ({counts.completed})
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
