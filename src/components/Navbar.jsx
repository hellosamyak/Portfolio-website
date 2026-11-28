import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import site from '../data/site.js';
import DoorIcon from './DoorIcon.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ night, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <header className="site-nav-wrap">
    <nav className="site-nav" aria-label="Main navigation">
      <Link to="/" className="nav-home" aria-label="Samyak's room, home" onClick={closeMenu}><span className="nav-door"><DoorIcon /></span><span className="nav-name">Samyak<span>’</span>s room</span></Link>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-links" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
      <div id="primary-links" className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
        {site.sections.map((section) => <NavLink key={section.path} to={section.path} onClick={closeMenu} className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`}>{section.label}</NavLink>)}
        <a className="resume-button" href={site.resumeUrl} download>Resume <span aria-hidden="true">↓</span></a>
        <ThemeToggle night={night} onToggle={onToggleTheme} />
      </div>
    </nav>
  </header>;
}
