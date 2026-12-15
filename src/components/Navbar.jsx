import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Contrast, Menu, X } from 'lucide-react';
import useActiveSection from '../hooks/useActiveSection.js';
import useTheme from '../hooks/useTheme.js';
import ResumeButton from './ResumeButton.jsx';
import { hero } from '../data/hero.js';

const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['education', 'Education'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['internship', 'Internship'],
  ['certifications', 'Certifications'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
];
const IDS = NAV.map(([id]) => id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 1180 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const items = NAV.map(([id, label]) => (
    <li key={id}>
      <a
        href={`#${id}`}
        className={active === id ? 'active' : ''}
        aria-current={active === id ? 'location' : undefined}
        onClick={() => setOpen(false)}
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header className="topbar">
      <nav className="container topbar-inner" aria-label="Main">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span>{hero.brandTop}</span>
          <strong>{hero.brandBottom}</strong>
        </a>
        <ul className="topbar-links">{items}</ul>
        <div className="topbar-actions">
          <ResumeButton label="Resume" className="btn btn-outline" showIcon={false} />
          <button
            type="button"
            className="btn btn-ghost theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <Contrast size={16} /> <span>Theme</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost menu-toggle"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            className="drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {items}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}