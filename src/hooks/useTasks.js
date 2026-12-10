import { initialTasks } from '../data/initialTasks.js';
import { useLocalStorage } from './useLocalStorage.js';

export const columns = [
  { id: 'todo', title: 'To Do', color: 'blue', icon: 'circle' },
  { id: 'progress', title: 'In Progress', color: 'amber', icon: 'loader' },
  { id: 'done', title: 'Done', color: 'green', icon: 'checkCircle' },
];

const createId = () => globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage('taskflow-tasks', initialTasks);

  const addTask = (task) => {
    setTasks((currentTasks) => {
      const columnTasks = currentTasks.filter((item) => item.status === task.status);
      const order = columnTasks.reduce((highest, item) => Math.max(highest, item.order), -1) + 1;
      return [...currentTasks, { ...task, id: createId(), order }];
    });
  };

  const updateTask = (taskId, updates) => {
    setTasks((currentTasks) => {
      const existingTask = currentTasks.find((task) => task.id === taskId);
      if (!existingTask) return currentTasks;
      const updatedTask = { ...existingTask, ...updates };
      if (existingTask.status === updatedTask.status) {
        return currentTasks.map((task) => (task.id === taskId ? updatedTask : task));
      }

      const sourceTasks = currentTasks
        .filter((task) => task.status === existingTask.status && task.id !== taskId)
        .sort((a, b) => a.order - b.order);
      const targetTasks = currentTasks
        .filter((task) => task.status === updatedTask.status && task.id !== taskId)
        .sort((a, b) => a.order - b.order);
      const reordered = new Map();
      sourceTasks.forEach((task, order) => reordered.set(task.id, { ...task, order }));
      targetTasks.forEach((task, order) => reordered.set(task.id, { ...task, order }));
      reordered.set(taskId, { ...updatedTask, order: targetTasks.length });
      return currentTasks.map((task) => reordered.get(task.id) ?? task);
    });
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const moveTask = (taskId, destinationId, destinationIndex) => {
    setTasks((currentTasks) => {
      const movedTask = currentTasks.find((task) => task.id === taskId);
      if (!movedTask) return currentTasks;

      const sourceTasks = currentTasks
        .filter((task) => task.status === movedTask.status && task.id !== taskId)
        .sort((a, b) => a.order - b.order);
      const destinationTasks = movedTask.status === destinationId
        ? sourceTasks
        : currentTasks.filter((task) => task.status === destinationId).sort((a, b) => a.order - b.order);
      const nextDestination = [...destinationTasks];
      nextDestination.splice(destinationIndex, 0, { ...movedTask, status: destinationId });

      const updated = currentTasks.filter((task) => task.id !== taskId);
      if (movedTask.status !== destinationId) {
        sourceTasks.forEach((task, order) => {
          const index = updated.findIndex((item) => item.id === task.id);
          updated[index] = { ...task, order };
        });
      }
      nextDestination.forEach((task, order) => {
        const nextTask = { ...task, status: destinationId, order };
        const index = updated.findIndex((item) => item.id === task.id);
        if (index === -1) updated.push(nextTask);
        else updated[index] = nextTask;
      });
      return updated;
    });
  };

  return { tasks, addTask, updateTask, deleteTask, moveTask };
}
