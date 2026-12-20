import { Check } from 'lucide-react';
import RepeatTag from '../RepeatTag';

/** A task drawn small, for the pictures on the home page. */
export default function MiniTask({ name, repeat = 'none', done = false, children }) {
  return (
    <div className={done ? 'mini-task is-done' : 'mini-task'}>
      <i>{done && <Check size={14} strokeWidth={3.5} />}</i>
      <span>{name}</span>
      {children ?? <RepeatTag repeat={repeat} />}
    </div>
  );
}
