import { motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import PageHeading from '../components/PageHeading.jsx';
import openSource from '../data/openSource.js';

export default function OpenSource() {
  const reduceMotion = useReducedMotion();
  return <main className="content-page page-shell">
    <div className="content-page-inner">
      <PageHeading path="/open-source" />
      <div className="open-source-list">
        {openSource.map((contribution, index) => <motion.article className="open-source-card" key={`${contribution.repo}-${contribution.title}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.36, delay: reduceMotion ? 0 : index * 0.08 }}>
          <div className="open-source-icon" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
          <div className="open-source-copy"><p className="eyebrow">{contribution.repo}</p><h2>{contribution.title}</h2><p>{contribution.impact}</p>
            <p className="pr-status">{contribution.status}</p>
            <a className="text-link pr-link" href={contribution.prUrl} target="_blank" rel="noreferrer">View pull request #{contribution.prNumber} <span aria-hidden="true">↗</span></a>
          </div>
        </motion.article>)}
      </div>
    </div>
  </main>;
}
