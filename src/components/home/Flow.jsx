import { useEffect, useState } from 'react';
import { Check, PencilLine, Repeat, RotateCcw, SquareCheck, WifiOff } from 'lucide-react';
import RepeatTag from '../RepeatTag';

const STEPS = [
  [PencilLine, 'Write it', 'Type a title and press Add.'],
  [Repeat, 'Set a repeat', 'Choose Once, Daily or Weekly.'],
  [SquareCheck, 'Complete it', 'One press when it is done.'],
  [RotateCcw, 'It comes back', 'A day later it is open again.'],
];

/**
 * One task going through the four steps. A ring draws itself around the current step, and the next
 * step starts when the ring closes. Pointing at the panel pauses it, and pressing a step stops it there.
 */
export default function Flow() {
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => setReady(true), []); // not in the built HTML, where nothing could hear the ring close

  const playing = ready && !stopped;
  const done = step === 2;

  return (
    <div
      className="flow"
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
    >
      <ol className={`flow-steps at-${step}${playing ? ' is-playing' : ''}${held ? ' is-held' : ''}`}>
        {STEPS.map(([Icon, label], index) => (
          <li key={label} className={index <= step ? 'is-reached' : undefined}>
            <button
              type="button" aria-current={index === step ? 'step' : undefined}
              onClick={() => { setStep(index); setStopped(true); }}
            >
              <span>
                <Icon size={26} aria-hidden="true" />
                {index === step && (
                  <svg className="flow-ring" viewBox="0 0 92 92" aria-hidden="true">
                    <circle cx="46" cy="46" r="44" />
                    <circle cx="46" cy="46" r="44" pathLength="1" onAnimationEnd={() => setStep((step + 1) % STEPS.length)} />
                  </svg>
                )}
              </span>
              {label}
            </button>
          </li>
        ))}
      </ol>
      <div className={done ? 'flow-task is-done' : 'flow-task'} aria-hidden="true">
        <i>{done && <Check size={16} strokeWidth={3.5} />}</i>
        <b key={step === 0 ? 'typing' : 'typed'} className={step === 0 ? 'is-typing' : undefined}>Water the plants</b>
        {step > 0 && <RepeatTag repeat="daily" />}
      </div>
      <p className="flow-text">{STEPS[step][2]}</p>
      <p className="flow-pill"><WifiOff size={18} aria-hidden="true" /> <b>Works offline</b> <span>Saved on your device</span></p>
    </div>
  );
}
