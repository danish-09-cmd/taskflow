import { Draggable, Droppable } from '@hello-pangea/dnd';
import Icon from './Icon.jsx';
import TaskCard from './TaskCard.jsx';

const emptyMessages = {
  todo: 'Nothing on the list yet. Add a task to get started.',
  progress: 'Work in progress will show up here.',
  done: 'Finished tasks will land here.',
};

export default function Column({ column, tasks, onAdd, onEdit, onDelete, dragDisabled }) {
  return (
    <section className={`board-column column-${column.color}`} aria-labelledby={`heading-${column.id}`}>
      <header className="column-header">
        <div className="column-title-group">
          <span className="column-dot" aria-hidden="true" />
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
            {tasks.length === 0 && (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true"><Icon name="plus" size={17} /></span>
                <p>{emptyMessages[column.id]}</p>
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
