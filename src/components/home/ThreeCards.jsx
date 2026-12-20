import { ChartColumn, PencilLine, SquareCheck, WifiOff } from 'lucide-react';
import MiniTask from './MiniTask';

const WEEK = [['M', 60], ['T', 35], ['W', 80], ['T', 100], ['F', 45], ['S', 80], ['S', 60]];

const CARDS = [
  {
    icon: PencilLine, label: 'Write', title: 'Add a task',
    text: 'Type a title, choose Once, Daily or Weekly, and press Add. A description is optional.',
    picture: (
      <div className="mini-form">
        <span>Buy groceries</span>
        <div><span>Weekly</span><b>Add</b></div>
      </div>
    ),
  },
  {
    icon: SquareCheck, label: 'Do', title: 'Complete it',
    text: 'One press marks a task as completed. Press again if it was a mistake.',
    picture: (
      <>
        <MiniTask name="Water the plants" done />
        <MiniTask name="Call the dentist" done />
        <MiniTask name="Buy groceries" />
      </>
    ),
  },
  {
    icon: ChartColumn, label: 'Look back', title: 'See your week',
    text: 'The dashboard counts what you completed each day and keeps your streak.',
    picture: (
      <div className="mini-week">
        {WEEK.map(([day, height], i) => <div key={i}><i style={{ height: `${height}%` }} />{day}</div>)}
      </div>
    ),
  },
];

export default function ThreeCards() {
  return (
    <div className="frame">
      <ul>
        {CARDS.map(({ icon: Icon, label, title, text, picture }) => (
          <li key={title}>
            <p className="label"><Icon size={16} aria-hidden="true" /> {label}</p>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="card-picture" aria-hidden="true">{picture}</div>
          </li>
        ))}
      </ul>
      <p className="frame-pill">
        <b><WifiOff size={18} aria-hidden="true" /> Works offline</b> After your first visit, the list opens without internet.
      </p>
    </div>
  );
}
