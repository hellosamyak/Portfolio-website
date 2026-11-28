import { motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import PageHeading from '../components/PageHeading.jsx';
import skills from '../data/skills.js';

export default function Skills() {
  const reduceMotion = useReducedMotion();
  return <main className="content-page page-shell">
    <div className="content-page-inner">
      <PageHeading path="/skills" />
      <div className="skill-groups">
        {skills.map((group, index) => <motion.section className="skill-group" key={group.group} aria-labelledby={`skill-${index}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.35, delay: reduceMotion ? 0 : index * 0.07 }}>
          <h2 id={`skill-${index}`}>{group.group}</h2>
          <ul className="skill-chip-list">{group.items.map((item) => <li className="skill-chip" key={item}>{item}</li>)}</ul>
        </motion.section>)}
      </div>
    </div>
  </main>;
}
