import { useRef, useState } from 'react';
import { REPEATS } from '../../data/repeats';

/** Title, description, repeat and Add in one row. */
export default function AddTask({ onAdd }) {
  const nameRef = useRef(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [repeat, setRepeat] = useState('daily');

  const submit = (event) => {
    event.preventDefault();
    nameRef.current.focus();
    if (!name.trim()) return;
    onAdd({ name, description, repeat });
    setName('');
    setDescription('');
  };

  return (
    <form className="add-task" onSubmit={submit} aria-label="Add a task">
      <label htmlFor="new-task" className="sr-only">Title</label>
      <input
        ref={nameRef} id="new-task" autoComplete="off" required maxLength={200} placeholder="Title"
        value={name} onChange={(e) => setName(e.target.value)}
      />
      <label htmlFor="new-note" className="sr-only">Description (optional)</label>
      <input
        id="new-note" autoComplete="off" maxLength={500} placeholder="Description (optional)"
        value={description} onChange={(e) => setDescription(e.target.value)}
      />
      <label htmlFor="new-repeat" className="sr-only">Repeat</label>
      <select id="new-repeat" value={repeat} onChange={(e) => setRepeat(e.target.value)}>
        {REPEATS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <button type="submit" className="button">Add</button>
    </form>
  );
}
