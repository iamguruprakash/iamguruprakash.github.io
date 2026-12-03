import { useState } from 'react';
import { profile } from '../portfolioData.js';

export const sections = [
  ['skills', 'Skills'], ['work', 'Work'], ['about', 'About'], ['contact', 'Contact'],
];

export default function Header({ active, progress, theme, onTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap header-row">
        <a className="brand" href="#top">{profile.name}</a>
        <nav id="menu" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="btn small" onClick={onTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button className="btn small menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
