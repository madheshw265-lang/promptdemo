/**
 * Formats a Date object as a local YYYY-MM-DD string.
 */
export function toLocalDateInputValue(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns a YYYY-MM-DD date offset by `days` from today in local time.
 */
export function getRelativeDateInputValue(days = 0) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return toLocalDateInputValue(date);
}

/**
 * Parses a YYYY-MM-DD string into a local midnight Date.
 */
export function parseLocalDate(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  return new Date(year, month - 1, day);
}

/**
 * Formats a YYYY-MM-DD string into a clean human-readable date (e.g. "Dec 5, 2026").
 */
export function formatDeadlineDate(dateStr) {
  const date = parseLocalDate(dateStr);
  if (!date) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Computes relative urgency metadata for a task's deadline.
 */
export function getDeadlineStatus(dateStr, completed) {
  const target = parseLocalDate(dateStr);
  if (!target) {
    return { label: '', tone: 'neutral' };
  }

  if (completed) {
    return { label: 'Done', tone: 'completed' };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target.getTime() - today.getTime()) / 86400000);

  if (diffDays < 0) {
    const overdueDays = Math.abs(diffDays);
    return {
      label: overdueDays === 1 ? '1 day overdue' : `${overdueDays} days overdue`,
      tone: 'overdue',
    };
  }
  if (diffDays === 0) {
    return { label: 'Due today', tone: 'today' };
  }
  if (diffDays === 1) {
    return { label: 'Tomorrow', tone: 'soon' };
  }
  if (diffDays <= 3) {
    return { label: `In ${diffDays} days`, tone: 'soon' };
  }
  return { label: `In ${diffDays} days`, tone: 'upcoming' };
}
