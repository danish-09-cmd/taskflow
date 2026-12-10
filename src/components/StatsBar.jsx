import Icon from './Icon.jsx';

const localDate = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === 'done').length;
  const overdue = tasks.filter((task) => task.status !== 'done' && task.dueDate && task.dueDate < localDate()).length;
  const stats = [
    { label: 'Total tasks', value: total, detail: 'Across this board', tone: 'violet', icon: 'listTodo' },
    { label: 'Completed', value: completed, detail: total ? `${Math.round((completed / total) * 100)}% of all tasks` : 'Ready when you are', tone: 'green', icon: 'checkCircle' },
    { label: 'Overdue', value: overdue, detail: overdue ? 'Needs your attention' : 'You’re all caught up', tone: 'orange', icon: 'alertTriangle' },
  ];

  return (
    <section className="stats-grid" aria-label="Board statistics">
      {stats.map((stat) => (
        <article className={`stat-card stat-${stat.tone}`} key={stat.label}>
          <span className="stat-mark"><Icon name={stat.icon} size={18} /></span>
          <div>
            <p className="stat-label">{stat.label}</p>
            <div className="stat-bottom"><strong>{stat.value}</strong><span>{stat.detail}</span></div>
          </div>
        </article>
      ))}
    </section>
  );
}
