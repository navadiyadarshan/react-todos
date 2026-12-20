import { Link, useLocation } from 'react-router';
import { SITE } from '../data/site';
import Logo from './Logo';

const GROUPS = [
  ['Site', [['/', 'Home'], ['/app', 'My todos'], ['/features', 'Features'], ['/about', 'About']]],
  ['Help', [['/faq', 'FAQ'], ['/contact', 'Contact']]],
  ['Legal', [['/privacy', 'Privacy policy'], ['/terms', 'Terms of use'], ['/mit-license', 'MIT License']]],
];

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="site-footer">
      {pathname !== '/app' && (
        <div className="wrap footer-call">
          <h2>Ready to clear your list?</h2>
          <p>Open it and type your first task. There is nothing to sign up for.</p>
          <Link className="button" to="/app">Start my list</Link>
        </div>
      )}
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Logo />
          <p>A free list for daily, weekly and one-off tasks, saved on your device.</p>
        </div>
        {GROUPS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap footer-end">
        <p>© 2025 <a href={SITE.portfolio}>{SITE.author}</a>. Open source under the MIT License.</p>
        <p><a href={SITE.repo}>Source code on GitHub</a></p>
      </div>
    </footer>
  );
}
