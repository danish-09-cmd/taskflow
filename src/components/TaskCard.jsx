import Icon from './Icon.jsx';

const formatDate = (dateString) => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(`${dateString}T00:00:00`));

export default function TaskCard({ task, onEdit, onDelete, dragHandleProps, draggableProps, innerRef, isDragging }) {
  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const overdue = task.status !== 'done' && task.dueDate && task.dueDate < todayString;

  return (
    <article
      className={`task-card${isDragging ? ' is-dragging' : ''}${overdue ? ' task-overdue' : ''}`}
      ref={innerRef}
      {...draggableProps}
      aria-label={`Task: ${task.title}`}
    >
      <div className="task-card-top">
        <button className="drag-handle" type="button" aria-label={`Drag ${task.title}`} title={`Drag ${task.title}`} {...dragHandleProps}>
          <Icon name="grip" size={17} />
        </button>
        <span className={`priority-pill priority-${task.priority.toLowerCase()}`}>
          <Icon name="flag" size={16} />{task.priority}
        </span>
        <div className="task-actions">
          <button type="button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`} title="Edit task"><Icon name="pencil" size={16} /></button>
          <button type="button" onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`} title="Delete task"><Icon name="trash" size={16} /></button>
        </div>
      </div>
      <h3>{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-card-bottom">
        <div className="task-tags" aria-label="Tags">
          {task.tags.length > 0 && <Icon name="tag" size={16} className="tags-icon" />}
          {task.tags.map((tag) => <span className="task-tag" key={tag}>{tag}</span>)}
        </div>
        {task.dueDate && (
          <span className={`due-date${overdue ? ' due-overdue' : ''}`}>
            {overdue && <Icon name="alertCircle" size={16} className="overdue-icon" />}
            <Icon name="calendar" size={16} />
            <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
            {overdue && <span className="sr-only">, overdue</span>}
          </span>
        )}
      </div>
    </article>
  );
}
