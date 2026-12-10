import { useEffect, useRef, useState } from 'react';
import { columns } from '../hooks/useTasks.js';
import Icon from './Icon.jsx';

const emptyForm = (status = 'todo') => ({
  title: '',
  description: '',
  priority: 'Medium',
  dueDate: '',
  tags: '',
  status,
});

export default function TaskModal({ open, task, initialStatus, onClose, onSave }) {
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const [form, setForm] = useState(emptyForm());
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setForm(task ? { ...task, tags: task.tags.join(', ') } : emptyForm(initialStatus));
    setError('');
  }, [open, task, initialStatus]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return undefined;
    dialog.showModal();
    titleRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [open]);

  if (!open) return null;

  const setField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const handleSubmit = (event) => {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError('Please enter a task title.');
      titleRef.current?.focus();
      return;
    }
    const tags = [...new Set(form.tags.split(',').map((tag) => tag.trim()).filter(Boolean))];
    onSave({ ...form, title, tags });
  };

  return (
    <dialog
      className="task-dialog"
      ref={dialogRef}
      aria-labelledby="task-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialogRef.current) onClose(); }}
    >
      <div className="dialog-header">
        <div>
          <span className="eyebrow">TASK DETAILS</span>
          <h2 id="task-dialog-title">{task ? 'Edit task' : 'Create a task'}</h2>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close task form" title="Close task form"><Icon name="close" /></button>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <label className="form-field">
          <span>Task title <span className="required-mark">*</span></span>
          <input ref={titleRef} type="text" value={form.title} onChange={setField('title')} maxLength={100} placeholder="e.g. Map out the first-run experience" aria-invalid={Boolean(error)} aria-describedby={error ? 'title-error' : undefined} />
          {error && <small className="field-error" id="title-error" role="alert">{error}</small>}
        </label>
        <label className="form-field">
          <span>Description</span>
          <textarea value={form.description} onChange={setField('description')} rows="3" maxLength={500} placeholder="Add a few details to help your team..." />
        </label>
        <div className="form-row">
          <label className="form-field">
            <span>Priority</span>
            <select value={form.priority} onChange={setField('priority')}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
          </label>
          <label className="form-field">
            <span>Status</span>
            <select value={form.status} onChange={setField('status')}>
              {columns.map((column) => <option key={column.id} value={column.id}>{column.title}</option>)}
            </select>
          </label>
        </div>
        <div className="form-row">
          <label className="form-field">
            <span>Due date</span>
            <input type="date" value={form.dueDate} onChange={setField('dueDate')} />
          </label>
          <label className="form-field">
            <span>Tags</span>
            <input type="text" value={form.tags} onChange={setField('tags')} placeholder="Design, Research" />
            <small>Separate tags with commas.</small>
          </label>
        </div>
        <div className="dialog-footer">
          <button className="button button-secondary" type="button" onClick={onClose}>Cancel</button>
          <button className="button button-primary" type="submit">{task ? 'Save changes' : 'Create task'}</button>
        </div>
      </form>
    </dialog>
  );
}
