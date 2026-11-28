import { Link } from 'react-router-dom';

export default function AboutPanel({ about, resumeUrl, onClose }) {
  return <section className="about-panel" aria-labelledby="about-panel-title">
    <button className="about-panel-close" type="button" onClick={onClose} aria-label="Close About panel and return to the full room">×</button>
    <div className="about-panel-person">
      <img src={about.photo} alt={about.photoAlt} />
      <div><p className="eyebrow">A little about me</p><h2 id="about-panel-title">{about.name}</h2></div>
    </div>
    <p className="about-panel-bio">{about.bio}</p>
    <dl className="about-facts">
      {about.facts.map((fact) => <div className="about-fact" key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
    </dl>
    <div className="currently-strip"><span>{about.currentlyLabel}</span><p>{about.currently}</p></div>
    <div className="about-panel-actions">
      <Link to={about.projectsPath} className="about-primary-action">{about.projectsCta}<span aria-hidden="true">↗</span></Link>
      <a href={resumeUrl} className="about-secondary-action" download>{about.resumeCta}<span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}
