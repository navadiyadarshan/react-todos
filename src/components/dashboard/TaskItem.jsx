import { useId, useState } from 'react';
import { ChevronDown, ChevronUp, GripVertical, Pencil } from 'lucide-react';
import { REPEATS } from '../../data/repeats';
import CompleteButton from '../CompleteButton';
import RepeatTag from '../RepeatTag';

function EditTask({ todo, onSave, onCancel }) {
  const id = useId();
  const [name, setName] = useState(todo.name);
  const [description, setDescription] = useState(todo.description ?? '');
  const [repeat, setRepeat] = useState(todo.repeat);

  const submit = (event) => {
    event.preventDefault();
    if (name.trim()) onSave({ name: name.trim(), description: description.trim(), repeat });
  };

  return (
    <form className="edit-task" onSubmit={submit} onKeyDown={(e) => e.key === 'Escape' && onCancel()}>
      <div>
        <label htmlFor={`${id}-name`}>Title</label>
        <input id={`${id}-name`} required autoFocus maxLength={200} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor={`${id}-repeat`}>Repeat</label>
        <select id={`${id}-repeat`} value={repeat} onChange={(e) => setRepeat(e.target.value)}>
          {REPEATS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      <div className="edit-note">
        <label htmlFor={`${id}-note`}>Description (optional)</label>
        <input id={`${id}-note`} maxLength={500} autoComplete="off" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="edit-actions">
        <button type="submit" className="button">Save</button>
        <button type="button" className="text-button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default function TaskItem({
  todo, editing, onEdit, onSave, onToggle, onDelete, onMove, canMove, isFirst, isLast, drag, isDragged, isTarget,
}) {
  if (editing) {
    return <li className="task"><EditTask todo={todo} onSave={onSave} onCancel={() => onEdit(false)} /></li>;
  }

  const look = ['task', todo.completed && 'is-done', isDragged && 'is-dragged', isTarget && !isDragged && 'is-target'];
  return (
    <li {...(canMove ? drag : {})} draggable={canMove} className={look.filter(Boolean).join(' ')}>
      {canMove && <span className="grip" aria-hidden="true"><GripVertical size={20} /></span>}
      <div className="task-text">
        <p className="task-name">{todo.name}</p>
        {todo.description && <p className="task-note">{todo.description}</p>}
      </div>
      <RepeatTag repeat={todo.repeat} />
      <div className="task-actions">
        <div className="task-tools">
          {canMove && (
            <>
              <button type="button" disabled={isFirst} onClick={() => onMove(-1)} aria-label={`Move ${todo.name} up`}><ChevronUp size={20} /></button>
              <button type="button" disabled={isLast} onClick={() => onMove(1)} aria-label={`Move ${todo.name} down`}><ChevronDown size={20} /></button>
            </>
          )}
          <button type="button" onClick={() => onEdit(true)} aria-label={`Edit ${todo.name}`}><Pencil size={18} /></button>
        </div>
        <CompleteButton done={todo.completed} name={todo.name} onClick={onToggle} />
        <button type="button" className="delete" onClick={onDelete} aria-label={`Delete: ${todo.name}`}>Delete</button>
      </div>
    </li>
  );
}
