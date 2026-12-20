import { GripVertical } from 'lucide-react';

const TASKS = ['Plan the day', 'Call the dentist', 'Buy groceries', 'Water the plants'];

/** A task being dragged, and the message that offers Undo. */
export default function OrderPicture() {
  return (
    <div className="picture-panel order-picture" aria-hidden="true">
      {TASKS.map((name, i) => (
        <div key={name} className={i === 1 ? 'order-row is-lifted' : 'order-row'}>
          <span><GripVertical size={18} /></span>{name}
        </div>
      ))}
      <p className="order-undo">Deleted “Clear the inbox” <b>Undo</b></p>
    </div>
  );
}
