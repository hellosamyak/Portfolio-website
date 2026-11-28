import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import useTheme from '../hooks/useTheme.js';
import site from '../data/site.js';
import SiteFooter from '../components/SiteFooter.jsx';

function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const section = site.sections.find((item) => item.path === pathname);
    const title = section ? `${section.title} — ${site.owner}` : pathname === '/quick-view' ? `Quick view — ${site.owner}` : pathname === '/room' ? `${site.owner}'s room` : pathname === '/' ? site.homeTitle : `Page not found — ${site.owner}`;
    const description = section?.description ?? (pathname === '/quick-view' ? 'A quick directory of Samyak’s portfolio sections.' : pathname === '/' ? site.homeDescription : pathname === '/room' ? 'Explore Samyak’s portfolio room.' : 'Step inside Samyak’s room: a computer science student building thoughtful web projects.');
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${window.location.origin}${pathname}`);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `${window.location.origin}${pathname}`);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', `${window.location.origin}/images/port-pfp.webp`);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', `${window.location.origin}/images/port-pfp.webp`);
  }, [pathname]);
  return null;
}

export default function MainLayout({ children }) {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const { night, toggleTheme } = useTheme();
  return <div className="app-shell">
    <RouteMetadata />
    <a className="skip-to-content" href="#main-content">Skip to content</a>
    {location.pathname !== '/' && <motion.div
      className="navbar-entrance"
      initial={location.state?.fromDoor ? (reduceMotion ? { opacity: 0 } : { y: '-100%', opacity: 0 }) : false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0.16 : 0.5, delay: location.state?.fromDoor && !reduceMotion ? 0.18 : 0, ease: 'easeOut' }}
    ><Navbar night={night} onToggleTheme={toggleTheme} /></motion.div>}
    <AnimatePresence mode="wait" initial={false}>
      <motion.div id="main-content" key={location.pathname} className="route-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.12 : 0.32, ease: 'easeOut' }}>
        {typeof children === 'function' ? children(location) : children}
        {(location.pathname === '/quick-view' || site.sections.some((section) => section.path === location.pathname)) && <SiteFooter />}
      </motion.div>
    </AnimatePresence>
  </div>;
}
