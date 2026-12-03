import { getRelativeDateInputValue } from '../utils/dateUtils';

export const SUGGESTED_SUBJECTS = [
  'Mathematics',
  'Computer Science',
  'Biology',
  'History',
  'Literature',
  'Physics',
];

const SUBJECT_PALETTES = [
  { bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' }, // indigo
  { bg: '#ECFEFF', text: '#0E7490', border: '#A5F3FC' }, // cyan
  { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' }, // emerald
  { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' }, // amber
  { bg: '#FDF2F8', text: '#BE185D', border: '#FBCFE8' }, // pink
  { bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE' }, // violet
  { bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA' }, // orange
];

const SUBJECT_COLOR_INDEX = {
  mathematics: 0, // indigo
  'computer science': 1, // cyan
  biology: 2, // emerald
  history: 3, // amber
  literature: 4, // pink
  physics: 5, // violet
  chemistry: 6, // orange
};

/**
 * Returns a consistent pastel badge style for any subject name.
 */
export function getSubjectStyle(subject) {
  const normalized = subject.trim().toLowerCase();
  if (normalized in SUBJECT_COLOR_INDEX) {
    return SUBJECT_PALETTES[SUBJECT_COLOR_INDEX[normalized]];
  }
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return SUBJECT_PALETTES[hash % SUBJECT_PALETTES.length];
}

/**
 * Creates fresh sample study tasks with dates relative to today.
 */
export function createSampleTasks() {
  return [
    {
      id: 'sample-1',
      title: 'Finish Calculus integration problem set',
      subject: 'Mathematics',
      deadline: getRelativeDateInputValue(0),
      completed: false,
      createdAt: Date.now() - 400000,
    },
    {
      id: 'sample-2',
      title: 'Implement binary search tree lab exercises',
      subject: 'Computer Science',
      deadline: getRelativeDateInputValue(1),
      completed: false,
      createdAt: Date.now() - 300000,
    },
    {
      id: 'sample-3',
      title: 'Review cellular respiration lecture notes',
      subject: 'Biology',
      deadline: getRelativeDateInputValue(3),
      completed: false,
      createdAt: Date.now() - 200000,
    },
    {
      id: 'sample-4',
      title: 'Draft thesis outline for Industrial Revolution essay',
      subject: 'History',
      deadline: getRelativeDateInputValue(-1),
      completed: true,
      createdAt: Date.now() - 500000,
    },
    {
      id: 'sample-5',
      title: 'Annotate chapters 4–6 of Frankenstein',
      subject: 'Literature',
      deadline: getRelativeDateInputValue(5),
      completed: true,
      createdAt: Date.now() - 600000,
    },
  ];
}
