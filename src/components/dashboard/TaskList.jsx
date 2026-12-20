import { useState } from 'react';
import { Filter } from 'lucide-react';
import { REPEATS } from '../../data/repeats';
import TaskItem from './TaskItem';

const STATUSES = [['all', 'All'], ['done', 'Completed'], ['open', 'Incomplete']];
const byStatus = { all: () => true, open: (t) => !t.completed, done: (t) => t.completed };

export default function TaskList({ todos, onUpdate, onToggle, onDelete, onMove }) {
  const [status, setStatus] = useState('all');
  const [repeat, setRepeat] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [dragFrom, setDragFrom] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  const inRepeat = todos.filter((todo) => repeat === 'all' || todo.repeat === repeat);
  const visible = inRepeat.filter(byStatus[status]);
  const filtered = status !== 'all' || repeat !== 'all';

  const clearFilters = () => {
    setStatus('all');
    setRepeat('all');
  };
  const endDrag = () => {
    setDragFrom(null);
    setDragOver(null);
  };

  return (
    <section aria-labelledby="tasks-title">
      <h2 id="tasks-title" className="sr-only">Your tasks</h2>
      <div className="filters">
        <Filter size={20} aria-hidden="true" />
        <label>
          Completion:
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map(([value, label]) => (
              <option key={value} value={value}>{label} ({inRepeat.filter(byStatus[value]).length})</option>
            ))}
          </select>
        </label>
        <label>
          Repeat:
          <select value={repeat} onChange={(e) => setRepeat(e.target.value)}>
            <option value="all">All</option>
            {REPEATS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <button type="button" className="reset" disabled={!filtered} onClick={clearFilters}>Reset Filters</button>
      </div>
      {visible.length === 0 ? (
        <p className="no-match">No tasks match these filters.</p>
      ) : (
        <ul className="tasks">
          {visible.map((todo, index) => (
            <TaskItem
              key={todo.id}
              todo={todo}
              editing={editingId === todo.id}
              onEdit={(on) => setEditingId(on ? todo.id : null)}
              onSave={(fields) => { onUpdate(todo.id, fields); setEditingId(null); }}
              onToggle={() => onToggle(todo)}
              onDelete={() => onDelete(todo.id)}
              onMove={(step) => onMove(index, index + step)}
              canMove={!filtered && todos.length > 1}
              isFirst={index === 0}
              isLast={index === visible.length - 1}
              isDragged={dragFrom === index}
              isTarget={dragOver === index && dragFrom !== null}
              drag={{
                onDragStart: (e) => { e.dataTransfer.effectAllowed = 'move'; setDragFrom(index); },
                onDragOver: (e) => { if (dragFrom !== null) { e.preventDefault(); setDragOver(index); } },
                onDrop: (e) => { e.preventDefault(); if (dragFrom !== null) onMove(dragFrom, index); endDrag(); },
                onDragEnd: endDrag,
              }}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
