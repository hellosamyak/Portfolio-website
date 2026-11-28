import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import PageHeading from '../components/PageHeading.jsx';
import projects from '../data/projects.js';
import site from '../data/site.js';

function ProjectLinks({ project }) {
  return <div className="case-actions">
    <a href={project.liveUrl || undefined} aria-disabled={!project.liveUrl} onClick={(event) => { if (!project.liveUrl) event.preventDefault(); }} target={project.liveUrl ? '_blank' : undefined} rel={project.liveUrl ? 'noreferrer' : undefined}>Live <span aria-hidden="true">↗</span></a>
    <a href={project.repoUrl || undefined} aria-disabled={!project.repoUrl} onClick={(event) => { if (!project.repoUrl) event.preventDefault(); }} target={project.repoUrl ? '_blank' : undefined} rel={project.repoUrl ? 'noreferrer' : undefined}>GitHub <span aria-hidden="true">↗</span></a>
  </div>;
}

function ProjectDrawer({ project, onClose }) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const closeOnEscape = (event) => { if (event.key === 'Escape') onClose(); };
    const keepFocusInDialog = (event) => {
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('keydown', keepFocusInDialog);
    dialogRef.current?.querySelector('button')?.focus();
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('keydown', keepFocusInDialog);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);
  return <motion.div className="drawer-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.22 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.aside ref={dialogRef} className="project-drawer" role="dialog" aria-modal="true" aria-labelledby="project-drawer-title" initial={reduceMotion ? { opacity: 0 } : { x: '100%' }} animate={reduceMotion ? { opacity: 1 } : { x: 0 }} exit={reduceMotion ? { opacity: 0 } : { x: '100%' }} transition={{ duration: reduceMotion ? 0.01 : 0.36, ease: 'easeOut' }}>
      <button className="drawer-close" type="button" onClick={onClose} aria-label="Close project details">×</button>
      <p className="eyebrow">Project notes</p>
      <h2 id="project-drawer-title">{project.title}</h2>
      <p className="drawer-summary">{project.summary}</p>
      <h3>Problem</h3><p>{project.problem}</p>
      <h3>My role</h3><p>{project.role}</p>
      <h3>Stack</h3><div className="tag-list">{project.stack.map((tag) => <span className="data-chip" key={tag}>{tag}</span>)}</div>
      <h3>Highlights</h3><ul className="drawer-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      <ProjectLinks project={project} />
    </motion.aside>
  </motion.div>;
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const reduceMotion = useReducedMotion();
  const currentProjects = projects.filter((project) => project.priority !== 'secondary');
  const additionalProjects = projects.filter((project) => project.priority === 'secondary');
  return <main className="content-page page-shell">
    <div className="content-page-inner">
      <PageHeading path="/projects" />
      <div className="project-section-heading"><h2>{site.projectSection.selectedTitle}</h2></div>
      <div className="case-grid">
        {currentProjects.map((project, index) => <motion.article className="case-card" key={project.id} initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.38, delay: reduceMotion ? 0 : index * 0.08 }}>
          {project.image ? <img className="case-preview" src={project.image} alt={`${project.title} project screenshot`} loading="lazy" decoding="async" /> : <div className="case-preview case-preview-placeholder" role="img" aria-label={`${project.title} screenshot placeholder`}><span className="preview-window"><i /><i /><i /></span><strong>{project.title}</strong><span className="preview-lines"><i /><i /><i /></span></div>}
          <div className="case-card-body">
            <div className="case-card-title-row"><span className="case-number">{String(index + 1).padStart(2, '0')}</span><h2>{project.title}</h2></div>
            <p>{project.summary}</p>
            <p className="case-problem"><strong>Problem</strong>{project.problem}</p>
            <div className="tag-list">{project.stack.map((tag) => <span className="data-chip" key={tag}>{tag}</span>)}</div>
            <button type="button" className="case-details-button" onClick={() => setSelected(project)}>Read the case <span aria-hidden="true">↗</span></button>
            <ProjectLinks project={project} />
          </div>
        </motion.article>)}
      </div>
      <section className="additional-projects" aria-labelledby="more-projects-heading">
        <header className="project-section-heading"><h2 id="more-projects-heading">{site.projectSection.moreTitle}</h2><p>{site.projectSection.moreNote}</p></header>
        <div className="legacy-project-grid">
          {additionalProjects.map((project, index) => <motion.article className="legacy-project-card" key={project.id} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0.01 : 0.34, delay: reduceMotion ? 0 : index * 0.045 }}>
            {project.image ? <img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" decoding="async" /> : <div className="legacy-project-art" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></div>}
            <div className="legacy-project-body"><p className="eyebrow">Earlier project</p><h3>{project.title}</h3><p>{project.summary}</p><div className="tag-list">{project.stack.map((tag) => <span className="data-chip" key={tag}>{tag}</span>)}</div><button type="button" className="case-details-button" onClick={() => setSelected(project)}>Project details <span aria-hidden="true">↗</span></button><ProjectLinks project={project} /></div>
          </motion.article>)}
        </div>
      </section>
    </div>
    <AnimatePresence>{selected && <ProjectDrawer project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
  </main>;
}
