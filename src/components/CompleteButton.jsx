import { useState } from 'react';
import { Check } from 'lucide-react';

/** The green button on a task. Pressing it again puts the task back. */
export default function CompleteButton({ done, name, onClick }) {
  // Tasks that were already completed when the page opened do not play the animation.
  const [pressed, setPressed] = useState(false);
  const label = done ? 'Completed' : 'Complete';
  return (
    <button
      type="button" className={done && pressed ? 'complete is-fresh' : 'complete'} aria-label={`${label}: ${name}`}
      onClick={() => { setPressed(true); onClick(); }}
    >
      {done && <Check size={16} strokeWidth={3} aria-hidden="true" />}{label}
    </button>
  );
}
