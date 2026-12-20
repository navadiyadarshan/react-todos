import { useState } from 'react';
import { CalendarDays, ChevronDown, CircleDot, RotateCcw, Sun } from 'lucide-react';
import MiniTask from './MiniTask';

const KINDS = [['none', CircleDot, 'Once'], ['daily', Sun, 'Daily'], ['weekly', CalendarDays, 'Weekly']];

const ITEMS = [
  {
    title: 'Daily tasks', kinds: ['daily'],
    text: 'For what you do every day. A daily task opens again 24 hours after it was added or last reset.',
    tasks: ['Wash the dishes', 'Water the plants', 'Walk for 30 minutes'], note: 'opens again after 24 hours',
  },
  {
    title: 'Weekly tasks', kinds: ['weekly'],
    text: 'For shopping, reports and cleaning. A weekly task opens again after 7 days.',
    tasks: ['Buy groceries', 'Send the weekly report', 'Plan the week’s meals'], note: 'opens again after 7 days',
  },
  {
    title: 'One-off tasks', kinds: ['none'],
    text: 'For things you do a single time. They stay completed until you delete them.',
    tasks: ['Pay the electricity bill', 'Call the dentist', 'Return library books'], note: 'stays completed',
  },
  {
    title: 'What comes back next', kinds: ['daily', 'weekly'],
    text: 'Your dashboard lists completed tasks with the day and time each one opens again.',
    back: [['Wash the dishes', 'Tomorrow, 9:00 AM'], ['Water the plants', 'Tomorrow, 6:30 PM'], ['Buy groceries', 'Friday, 10:00 AM']],
  },
];

/** Open a kind of task and the picture beside it follows. */
export default function Repeats() {
  const [open, setOpen] = useState(0);
  const { kinds, tasks, note, back } = ITEMS[open];

  return (
    <div className="repeats">
      <div className="picture-panel" aria-hidden="true">
        <div className="kinds">
          {KINDS.map(([kind, Icon, label]) => (
            <div key={kind} className={kinds.includes(kind) ? 'is-on' : ''}><span><Icon size={22} /></span>{label}</div>
          ))}
        </div>
        {back?.map(([name, when]) => <MiniTask key={name} name={name} done><small>{when}</small></MiniTask>)}
        {tasks?.map((name, i) => <MiniTask key={name} name={name} repeat={kinds[0]} done={i === 0} />)}
        {note && <p className="picture-note"><RotateCcw size={16} /> <b>{tasks[0]}</b> {note}</p>}
      </div>
      <div className="accordion">
        {ITEMS.map(({ title, text }, index) => (
          <div key={title} className={index === open ? 'is-open' : ''}>
            <h3>
              <button type="button" aria-expanded={index === open} aria-controls={`repeat-${index}`} onClick={() => setOpen(index)}>
                {title} <ChevronDown size={20} aria-hidden="true" />
              </button>
            </h3>
            <p id={`repeat-${index}`} hidden={index !== open}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
