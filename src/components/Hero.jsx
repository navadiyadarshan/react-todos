import { Link } from 'react-router';
import Flow from './home/Flow';

/** Top of the landing and city pages: the promise on the left, how it works on the right. */
export default function Hero({ title, text, children }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>{title}</h1>
          <p className="hero-text">{text}</p>
          <Link className="button" to="/app">Start my list</Link>
          {children}
        </div>
        <Flow />
      </div>
    </section>
  );
}
