import { useState } from 'react';
import { STARTERS } from '../data/starters';
import SampleList from './SampleList';

/** Pick a ready-made list, try it, then keep it. */
export default function StarterPicker({ onStart }) {
  const [key, setKey] = useState('home');
  return (
    <div>
      <div className="tabs" role="group" aria-label="Ready-made list">
        {Object.entries(STARTERS).map(([value, { label }]) => (
          <button key={value} type="button" aria-pressed={value === key} onClick={() => setKey(value)}>{label}</button>
        ))}
      </div>
      <SampleList key={key} tasks={STARTERS[key].tasks} action="Start with this list" onStart={onStart} />
    </div>
  );
}
