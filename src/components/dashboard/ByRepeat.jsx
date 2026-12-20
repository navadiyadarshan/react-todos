import { REPEATS } from '../../data/repeats';
import Progress from '../Progress';

/** How far along the one-off, daily and weekly tasks are. */
export default function ByRepeat({ todos }) {
  return (
    <section className="box" aria-labelledby="repeat-title">
      <h2 id="repeat-title">By repeat</h2>
      <ul className="repeat-bars">
        {REPEATS.map(([value, label]) => {
          const all = todos.filter((todo) => todo.repeat === value);
          const done = all.filter((todo) => todo.completed).length;
          return (
            <li key={value}>
              <span>{label}</span><b>{all.length ? `${done} of ${all.length}` : 'None'}</b>
              <Progress share={all.length ? done / all.length : 0} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
