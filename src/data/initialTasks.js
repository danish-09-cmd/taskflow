const dateFromToday = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export const initialTasks = [
  {
    id: 'task-onboarding',
    title: 'Review onboarding flow',
    description: 'Walk through the new user journey and flag any rough edges.',
    priority: 'High',
    dueDate: dateFromToday(2),
    tags: ['Design', 'UX'],
    status: 'todo',
    order: 0,
  },
  {
    id: 'task-feedback',
    title: 'Collect customer feedback',
    description: 'Pull the latest interview notes into one summary for the team.',
    priority: 'Medium',
    dueDate: dateFromToday(4),
    tags: ['Research'],
    status: 'todo',
    order: 1,
  },
  {
    id: 'task-release-notes',
    title: 'Prepare release notes',
    description: 'Summarize the improvements included in the next release.',
    priority: 'Low',
    dueDate: '',
    tags: ['Launch'],
    status: 'todo',
    order: 2,
  },
  {
    id: 'task-widgets',
    title: 'Build dashboard widgets',
    description: 'Add the activity and completion widgets to the project overview.',
    priority: 'High',
    dueDate: dateFromToday(1),
    tags: ['Frontend', 'Dashboard'],
    status: 'progress',
    order: 0,
  },
  {
    id: 'task-accessibility',
    title: 'Audit accessibility states',
    description: 'Check keyboard focus, contrast, and labels across core screens.',
    priority: 'Medium',
    dueDate: dateFromToday(-1),
    tags: ['Quality'],
    status: 'progress',
    order: 1,
  },
  {
    id: 'task-goals',
    title: 'Define project goals',
    description: 'Align on the outcomes this quarter’s work should deliver.',
    priority: 'Low',
    dueDate: dateFromToday(-3),
    tags: ['Planning'],
    status: 'done',
    order: 0,
  },
];
