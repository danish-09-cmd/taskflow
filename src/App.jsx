import { useEffect, useMemo, useState } from 'react';
import Board from './components/Board.jsx';
import { NoResultsIllustration } from './components/EmptyStateIllustration.jsx';
import FilterBar from './components/FilterBar.jsx';
import Icon from './components/Icon.jsx';
import Logo from './components/Logo.jsx';
import StatsBar from './components/StatsBar.jsx';
import TaskModal from './components/TaskModal.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useTasks } from './hooks/useTasks.js';

export default function App() {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTasks();
  const [theme, setTheme] = useLocalStorage('taskflow-theme', 'light');
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('all');
  const [tag, setTag] = useState('all');
  const [modal, setModal] = useState({ open: false, task: null, status: 'todo' });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const availableTags = useMemo(() => [...new Set(tasks.flatMap((task) => task.tags))].sort((a, b) => a.localeCompare(b)), [tasks]);
  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesPriority = priority === 'all' || task.priority === priority;
    const matchesTag = tag === 'all' || task.tags.includes(tag);
    return matchesSearch && matchesPriority && matchesTag;
  }), [tasks, search, priority, tag]);
  const hasFilters = Boolean(search || priority !== 'all' || tag !== 'all');

  const openNewTask = (status = 'todo') => setModal({ open: true, task: null, status });
  const openEditTask = (task) => setModal({ open: true, task, status: task.status });
  const closeModal = () => setModal((current) => ({ ...current, open: false }));
  const saveTask = (task) => {
    if (modal.task) updateTask(modal.task.id, task);
    else addTask(task);
    closeModal();
  };
  const confirmDelete = (task) => {
    if (window.confirm(`Delete “${task.title}”? This action cannot be undone.`)) deleteTask(task.id);
  };
  const clearFilters = () => { setSearch(''); setPriority('all'); setTag('all'); };

  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.key === '/' && !document.querySelector('dialog[open]') && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        document.querySelector('.search-field input')?.focus();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n') {
        event.preventDefault();
        openNewTask();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#main" aria-label="TaskFlow home">
          <Logo className="brand-mark" />
          <span>TaskFlow</span>
        </a>
        <div className="topbar-right">
          <span className="topbar-divider" aria-hidden="true" />
          <span className="workspace-label">Workspace</span>
          <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
          <span className="avatar" aria-hidden="true">JD</span>
        </div>
      </header>

      <main id="main" className="main-content">
        <section className="page-heading" aria-labelledby="page-title">
          <div>
            <div className="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><span>Product team</span></div>
            <div className="title-line">
              <div>
                <h1 id="page-title">Product roadmap</h1>
                <p>Plan work, track progress, and ship with focus.</p>
              </div>
              <button className="button button-primary new-task-button" type="button" onClick={() => openNewTask()}>
                <Icon name="plus" size={18} /> New task <span className="shortcut-hint">Ctrl / ⌘ N</span>
              </button>
            </div>
          </div>
          <div className="heading-meta"><span className="status-indicator" />All changes saved locally</div>
        </section>

        <StatsBar tasks={tasks} />

        <section className="board-section" aria-labelledby="board-title">
          <div className="board-heading">
            <div>
              <h2 id="board-title">Project board</h2>
              <p>Keep the team moving forward.</p>
            </div>
            <FilterBar
              search={search} setSearch={setSearch}
              priority={priority} setPriority={setPriority}
              tag={tag} setTag={setTag}
              tags={availableTags} hasFilters={hasFilters} onClear={clearFilters}
            />
          </div>
          {hasFilters && <p className="filter-note">Drag and drop is paused while filters are active. <button type="button" onClick={clearFilters}>Clear filters</button> to reorder tasks.</p>}
          <Board
            tasks={filteredTasks}
            onMove={moveTask}
            onAdd={openNewTask}
            onEdit={openEditTask}
            onDelete={confirmDelete}
            dragDisabled={hasFilters}
          />
          {hasFilters && filteredTasks.length === 0 && (
            <div className="no-results" role="status">
              <NoResultsIllustration />
              <p>No matching tasks</p>
              <span>Try another title, priority, or tag.</span>
            </div>
          )}
        </section>
        <footer className="page-footer"><span>Made for focused work.</span><span>Tip: press <kbd>/</kbd> to search or <kbd>Ctrl / ⌘ N</kbd> to add a task.</span></footer>
      </main>

      <TaskModal
        open={modal.open}
        task={modal.task}
        initialStatus={modal.status}
        onClose={closeModal}
        onSave={saveTask}
      />
    </div>
  );
}
