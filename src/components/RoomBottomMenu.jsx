import { NavLink } from 'react-router-dom';
import site from '../data/site.js';

export default function RoomBottomMenu() {
  return <nav className="room-bottom-menu" aria-label="Portfolio sections">
    <div className="room-bottom-menu-scroll">
      {site.sections.map((section) => <NavLink key={section.path} to={section.path} className={({ isActive }) => `room-bottom-link${isActive ? ' room-bottom-link-active' : ''}`}>{section.label}</NavLink>)}
    </div>
  </nav>;
}
