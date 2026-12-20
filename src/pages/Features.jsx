import { Link } from 'react-router';
import PageBody from '../components/PageBody';
import PageHeader from '../components/PageHeader';

const FEATURES = [
  ['Filters', 'Show only what is incomplete, only what is completed, or only your daily or weekly tasks. Reset Filters shows everything again.'],
  ['Your own order', 'Drag a task to move it, or use the up and down buttons on a phone or keyboard.'],
  ['Edit and undo', 'Change the title, description or repeat at any time. If you delete a task by mistake, press Undo.'],
  ['Descriptions', 'Add a line of detail under a task, such as an address or a phone number. It is optional.'],
  ['Offline', 'After the first visit the app opens without internet, and changes are saved straight away.'],
  ['Install it', 'Add it to your phone or computer and it opens in its own window, like any other app.'],
  ['Dashboard', 'See what is left, what you finished each day this week, your streak and the task that has waited longest.'],
];

export default function Features() {
  return (
    <>
      <PageHeader title="What the list can do">Write a task down, see it at the right time and tick it off.</PageHeader>
      <PageBody>
        <h2>Tasks that repeat</h2>
        <p>
          Choose Once, Daily or Weekly when you add a task. Daily tasks open again 24 hours after they were
          added or last reset, and weekly tasks after 7 days.
        </p>
        {FEATURES.map(([name, text]) => (
          <section key={name}>
            <h2>{name}</h2>
            <p>{text}</p>
          </section>
        ))}
        <h2>What it does not do</h2>
        <p>
          There is no sync between devices, no shared lists and no reminders. If you need those, a larger task
          manager will suit you better.
        </p>
        <p><Link to="/app" className="button">Open my todos</Link></p>
      </PageBody>
    </>
  );
}
