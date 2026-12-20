import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import useNow from '../hooks/useNow';
import { useTodos } from '../hooks/useTodos';
import { useInstall } from '../lib/install';
import StarterPicker from '../components/StarterPicker';
import AddTask from '../components/dashboard/AddTask';
import ByRepeat from '../components/dashboard/ByRepeat';
import ComingBack from '../components/dashboard/ComingBack';
import Summary from '../components/dashboard/Summary';
import TaskList from '../components/dashboard/TaskList';
import Week from '../components/dashboard/Week';

const today = (now) => new Date(now).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

export default function TodoApp() {
  const { todos, history, saveFailed, add, update, toggle, remove, restore, move } = useTodos();
  const now = useNow();
  const install = useInstall();
  const [deleted, setDeleted] = useState(null);

  useEffect(() => {
    if (!deleted) return undefined;
    const timer = setTimeout(() => setDeleted(null), 8000);
    return () => clearTimeout(timer);
  }, [deleted]);

  const ready = todos !== null && now !== null;

  return (
    <div className="wrap app">
      <div className="app-head">
        <h1>My Todos</h1>
        <p>{ready ? today(now) : ' '}</p>
      </div>
      <AddTask onAdd={add} />

      {saveFailed && (
        <p role="alert" className="warning">
          Your browser did not save the last change, so it will be lost when you close this page. Storage may be
          full or blocked for this site.
        </p>
      )}

      {!ready && (
        <div role="status">
          <span className="sr-only">Loading your todos</span>
          <div className="skeleton skeleton-summary" />
          <div className="skeleton skeleton-tasks" />
        </div>
      )}

      {ready && todos.length === 0 && (
        <section className="empty" aria-labelledby="empty-title">
          <h2 id="empty-title">Nothing here yet</h2>
          <p>Add your first task above, or begin with a ready-made list.</p>
          <StarterPicker onStart={(tasks) => [...tasks].reverse().forEach(add)} />
        </section>
      )}

      {ready && todos.length > 0 && (
        <>
          <Summary todos={todos} history={history} now={now} />
          <div className="dashboard">
            <TaskList
              todos={todos} onUpdate={update} onToggle={toggle} onMove={move}
              onDelete={(id) => setDeleted(remove(id))}
            />
            <div className="dashboard-side">
              <Week history={history} now={now} />
              <ComingBack todos={todos} now={now} />
              <ByRepeat todos={todos} />
            </div>
          </div>
        </>
      )}

      {install && (
        <button type="button" className="button install" onClick={install}><Download size={18} /> Install app</button>
      )}

      <div role="status" className="toast-area">
        {deleted && (
          <div className="toast">
            <span>Deleted “{deleted.todo.name}”</span>
            <button type="button" onClick={() => { restore(deleted); setDeleted(null); }}>Undo</button>
          </div>
        )}
      </div>
    </div>
  );
}
