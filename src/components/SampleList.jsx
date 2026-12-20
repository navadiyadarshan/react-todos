import { useState } from 'react';
import CompleteButton from './CompleteButton';
import RepeatTag from './RepeatTag';

/**
 * Sample tasks that can be tried before keeping them. Deleted ones are left out of the copy.
 */
export default function SampleList({ tasks, action, onStart }) {
  const [left, setLeft] = useState(tasks);
  const [done, setDone] = useState(() => new Set([tasks[0].name]));

  const toggle = (name) => {
    const next = new Set(done);
    if (!next.delete(name)) next.add(name);
    setDone(next);
  };

  return (
    <div>
      <ul className="tasks">
        {left.map(({ name, repeat }) => (
          <li key={name} className={done.has(name) ? 'task is-done' : 'task'}>
            <div className="task-text"><p className="task-name">{name}</p></div>
            <RepeatTag repeat={repeat} />
            <div className="task-actions">
              <CompleteButton done={done.has(name)} name={name} onClick={() => toggle(name)} />
              <button
                type="button" className="delete" aria-label={`Delete: ${name}`}
                onClick={() => setLeft(left.filter((task) => task.name !== name))}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="sample-end">
        {left.length > 0 ? (
          <button type="button" className="button" onClick={() => onStart(left)}>{action}</button>
        ) : (
          <button type="button" className="button" onClick={() => setLeft(tasks)}>Bring the sample tasks back</button>
        )}
      </div>
    </div>
  );
}
