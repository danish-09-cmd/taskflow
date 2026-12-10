import { Draggable, Droppable } from '@hello-pangea/dnd';
import Icon from './Icon.jsx';
import TaskCard from './TaskCard.jsx';
import { EmptyColumnIllustration } from './EmptyStateIllustration.jsx';

const emptyMessages = {
  todo: 'Create your first task to get started.',
  progress: 'Move a task here when work begins.',
  done: 'Completed tasks will appear here.',
};

export default function Column({ column, tasks, onAdd, onEdit, onDelete, dragDisabled }) {
  return (
    <section className={`board-column column-${column.color} column-${column.id}`} aria-labelledby={`heading-${column.id}`}>
      <header className="column-header">
        <div className="column-title-group">
          <Icon name={column.icon} size={17} className="column-status-icon" />
          <h2 id={`heading-${column.id}`}>{column.title}</h2>
          <span className="column-count" aria-label={`${tasks.length} tasks`}>{tasks.length}</span>
        </div>
        <button className="icon-button column-add" type="button" onClick={() => onAdd(column.id)} aria-label={`Add task to ${column.title}`} title="Add task">
          <Icon name="plus" size={17} />
        </button>
      </header>
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            className={`task-list${snapshot.isDraggingOver ? ' is-dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
            aria-label={`${column.title} tasks`}
          >
            {tasks.length === 0 && !dragDisabled && (
              <div className="empty-state">
                <EmptyColumnIllustration />
                <p>No tasks here yet</p>
                <span className="empty-hint">{emptyMessages[column.id]}</span>
                <button type="button" onClick={() => onAdd(column.id)}>Add a task</button>
              </div>
            )}
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index} isDragDisabled={dragDisabled}>
                {(dragProvided, dragSnapshot) => (
                  <TaskCard
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    innerRef={dragProvided.innerRef}
                    draggableProps={dragProvided.draggableProps}
                    dragHandleProps={dragProvided.dragHandleProps}
                    isDragging={dragSnapshot.isDragging}
                  />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </section>
  );
}
