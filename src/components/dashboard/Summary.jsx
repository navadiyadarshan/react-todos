import { streak } from '../../lib/history';
import Progress from '../Progress';

const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

const waitingLongest = (open, now) => {
  if (!open.length) return ['Nothing', 'Every task is completed'];
  const oldest = open.reduce((a, b) => (b.createdAt < a.createdAt ? b : a));
  const days = Math.max(0, Math.floor((now - oldest.createdAt) / 86400000));
  return [days ? count(days, 'day') : 'Under a day', oldest.name];
};

/** The four numbers above the list. */
export default function Summary({ todos, history, now }) {
  const open = todos.filter((todo) => !todo.completed);
  const done = todos.length - open.length;
  const run = streak(history, new Date(now));
  const [waited, waitingName] = waitingLongest(open, now);

  return (
    <dl className="summary">
      <div>
        <dt>Left to do</dt>
        <dd>{count(open.length, 'task')}</dd>
        <dd>{open.length ? `Next: ${open[0].name}` : 'Everything is done'}</dd>
      </div>
      <div>
        <dt>Completed</dt>
        <dd>{Math.round((done / todos.length) * 100)}%</dd>
        <dd>{done} of {todos.length} <Progress share={done / todos.length} /></dd>
      </div>
      <div>
        <dt>Streak</dt>
        <dd>{count(run, 'day')}</dd>
        <dd>{run ? 'in a row with a task completed' : 'Complete a task to start one'}</dd>
      </div>
      <div>
        <dt>Waiting longest</dt>
        <dd>{waited}</dd>
        <dd>{waitingName}</dd>
      </div>
    </dl>
  );
}
