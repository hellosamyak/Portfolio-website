import { Link } from 'react-router-dom';
import site from '../data/site.js';

export default function QuickView() {
  return <main className="quick-view page-shell">
    <p className="quick-note">No knocking needed.</p>
    <h1>Everything in Samyak’s room</h1>
    <p className="intro-copy">A computer science student building thoughtful things for the web. Pick a section to explore.</p>
    <nav className="quick-grid" aria-label="Portfolio sections">
      {site.sections.map((section, index) => <Link className="quick-card" key={section.path} to={section.path}>
        <span className="card-index">0{index + 1}</span><span className="card-title">{section.label}</span><span className="card-arrow" aria-hidden="true">↗</span>
      </Link>)}
    </nav>
    <p className="quick-foot">The room is being arranged. The door takes you back to the beginning.</p>
  </main>;
}
