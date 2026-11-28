import { motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import PageHeading from '../components/PageHeading.jsx';
import experience from '../data/experience.js';

export default function Experience() {
  const reduceMotion = useReducedMotion();
  return <main className="content-page page-shell">
    <div className="content-page-inner">
      <PageHeading path="/experience" />
      <ol className="experience-timeline">
        {experience.map((entry, index) => <motion.li className="experience-entry" key={`${entry.type}-${entry.title}-${entry.org}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.36, delay: reduceMotion ? 0 : index * 0.07 }}>
          <span className="timeline-marker" aria-hidden="true" />
          <article className={`experience-card${entry.type === 'hackathon' ? ' experience-hackathon' : ''}`}>
            <div className="experience-card-top"><p className="experience-type">{entry.type}</p>{entry.date && <time>{entry.date}</time>}</div>
            <div className="experience-title-row"><div><h2>{entry.title}</h2><p className="experience-org">{entry.org}</p></div>{entry.award && <span className="achievement-stamp" aria-label={entry.award}>{entry.award}</span>}</div>
            <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        </motion.li>)}
      </ol>
    </div>
  </main>;
}
