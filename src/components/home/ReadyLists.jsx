import { useState } from 'react';
import { STARTERS } from '../../data/starters';
import useStartList from '../../hooks/useStartList';
import MiniTask from './MiniTask';

/** Choose a ready-made list and open it as your own. */
export default function ReadyLists() {
  const [key, setKey] = useState('home');
  const { start, failed } = useStartList();
  const { tasks } = STARTERS[key];

  return (
    <div className="picture-panel ready-lists">
      <div className="tabs" role="group" aria-label="Ready-made list">
        {Object.entries(STARTERS).map(([value, { label }]) => (
          <button key={value} type="button" aria-pressed={value === key} onClick={() => setKey(value)}>{label}</button>
        ))}
      </div>
      {tasks.map(({ name, repeat }) => <MiniTask key={name} name={name} repeat={repeat} />)}
      <button type="button" className="button" onClick={() => start(tasks)}>Start with this list</button>
      {failed && <p role="alert" className="form-error">Your browser blocked saving, so nothing was added.</p>}
    </div>
  );
}
