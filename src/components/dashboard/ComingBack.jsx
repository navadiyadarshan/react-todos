import { RESET_AFTER } from '../../helper';

const startOfDay = (time) => new Date(time).setHours(0, 0, 0, 0);

const when = (time, now) => {
  const date = new Date(time);
  const clock = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const days = Math.round((startOfDay(time) - startOfDay(now)) / 86400000);
  if (days <= 0) return `Today, ${clock}`;
  if (days === 1) return `Tomorrow, ${clock}`;
  return `${date.toLocaleDateString('en-US', { weekday: 'long' })}, ${clock}`;
};

/** Completed tasks that will open again, soonest first. */
export default function ComingBack({ todos, now }) {
  const next = todos
    .filter((todo) => todo.completed && RESET_AFTER[todo.repeat])
    .map((todo) => ({ ...todo, at: todo.createdAt + RESET_AFTER[todo.repeat] }))
    .sort((a, b) => a.at - b.at);

  return (
    <section className="box" aria-labelledby="back-title">
      <h2 id="back-title">Coming back</h2>
      {next.length === 0 ? (
        <p className="box-note">Daily and weekly tasks you complete appear here until they are due again.</p>
      ) : (
        <ul className="coming">
          {next.slice(0, 4).map((todo) => (
            <li key={todo.id}><span>{todo.name}</span><b>{when(todo.at, now)}</b></li>
          ))}
        </ul>
      )}
    </section>
  );
}
