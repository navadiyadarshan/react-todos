/** A flat bar; the number beside it is always written out in text too. */
export default function Progress({ share }) {
  return <i className="progress" aria-hidden="true"><em style={{ width: `${share * 100}%` }} /></i>;
}
