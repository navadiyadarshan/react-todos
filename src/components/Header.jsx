import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ListTodo, Menu, Plus, X } from 'lucide-react';
import useScrolled from '../hooks/useScrolled';
import Logo from './Logo';

const LINKS = [
  ['/', 'Home'],
  ['/app', 'My todos'],
  ['/about', 'About'],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  return (
    <header
      className={scrolled ? 'site-header is-scrolled' : 'site-header'}
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <div className="header-bar">
        <Logo onClick={close} />
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Main">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close}>{label}</NavLink>
          ))}
        </nav>
        {pathname === '/app' ? (
          <button
            type="button" className="button header-action" aria-label="Add task"
            onClick={() => { close(); document.getElementById('new-task')?.focus(); }}
          >
            <Plus size={20} /> <span>Add task</span>
          </button>
        ) : (
          <Link to="/app" className="button header-action" aria-label="Open my todos" onClick={close}>
            <ListTodo size={20} /> <span>Open my todos</span>
          </Link>
        )}
        <button
          type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
