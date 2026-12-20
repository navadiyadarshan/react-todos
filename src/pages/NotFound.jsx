import { Link } from 'react-router';
import PageHeader from '../components/PageHeader';

export default function NotFound() {
  return (
    <>
      <PageHeader title="This page does not exist">The address may be mistyped, or the page may have moved.</PageHeader>
      <div className="light">
        <div className="wrap message">
          <p>Your tasks are not affected.</p>
          <Link className="button" to="/app">Open my todos</Link>
        </div>
      </div>
    </>
  );
}
