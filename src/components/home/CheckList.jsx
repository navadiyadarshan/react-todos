import { Check } from 'lucide-react';

export default function CheckList({ items }) {
  return (
    <ul className="check-list">
      {items.map((item) => <li key={item}><Check size={16} strokeWidth={3} aria-hidden="true" /> {item}</li>)}
    </ul>
  );
}
