import { lastWeek } from '../../lib/history';

/** Tasks completed on each of the last 7 days. */
export default function Week({ history, now }) {
  const days = lastWeek(history, new Date(now));
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const most = Math.max(1, ...days.map((day) => day.count));

  return (
    <section className="box week" aria-labelledby="week-title">
      <h2 id="week-title">Your week</h2>
      <p className="box-note">
        {total ? `${total} ${total === 1 ? 'task' : 'tasks'} completed in the last 7 days` : 'Complete a task and it is counted here'}
      </p>
      <ol>
        {days.map(({ key, date, count, isToday }) => (
          <li key={key} className={isToday ? 'is-today' : undefined}>
            <span className="sr-only">{date.toLocaleDateString('en-US', { weekday: 'long' })}: {count}</span>
            <b aria-hidden="true">{count}</b>
            <i aria-hidden="true"><em style={{ height: `${(count / most) * 100}%` }} /></i>
            <span aria-hidden="true">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
