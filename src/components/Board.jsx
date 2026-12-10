import { DragDropContext } from '@hello-pangea/dnd';
import { columns } from '../hooks/useTasks.js';
import Column from './Column.jsx';

export default function Board({ tasks, onMove, onAdd, onEdit, onDelete, dragDisabled }) {
  const handleDragEnd = ({ source, destination, draggableId }) => {
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;
    onMove(draggableId, destination.droppableId, destination.index);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="board-grid">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id).sort((a, b) => a.order - b.order)}
            onAdd={onAdd}
            onEdit={onEdit}
            onDelete={onDelete}
            dragDisabled={dragDisabled}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
