import { Link } from 'react-router';
import { SITE } from '../data/site';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick}>
      <img src="/logo.png" alt="" width="38" height="34" />
      {SITE.name}
    </Link>
  );
}
