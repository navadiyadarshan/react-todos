import { Tag } from 'lucide-react';
import { repeatLabel } from '../data/repeats';

/** Green for daily, blue for weekly. Tasks done once have no tag. */
export default function RepeatTag({ repeat }) {
  if (repeat === 'none') return null;
  return <span className={`tag tag-${repeat}`}><Tag size={16} aria-hidden="true" /> {repeatLabel(repeat)}</span>;
}
