import { createElement, lazy, Suspense, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import MainLayout from './layouts/MainLayout.jsx';
import useIntroSeen from './hooks/useIntroSeen.js';
import { ThemeProvider } from './hooks/ThemeContext.jsx';
import useTheme from './hooks/useTheme.js';
import site from './data/site.js';

const Door = lazy(() => import('./scenes/Door.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const QuickView = lazy(() => import('./pages/QuickView.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Experience = lazy(() => import('./pages/Experience.jsx'));
const Skills = lazy(() => import('./pages/Skills.jsx'));
const OpenSource = lazy(() => import('./pages/OpenSource.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

function Landing() {
  const navigate = useNavigate();
  const [entering, setEntering] = useState(false);
  const [introSeen, markIntroSeen] = useIntroSeen();
  const reduceMotion = useReducedMotion();
  const { night, toggleTheme } = useTheme();
  const openDoor = () => {
    if (entering) return;
    setEntering(true);
    markIntroSeen();
    window.setTimeout(() => navigate('/room', { state: { fromDoor: true } }), reduceMotion ? 140 : 960);
  };
  const skipIntro = () => { markIntroSeen(); };
  return <Suspense fallback={<div className="loading-scene">A little room is taking shape…</div>}><Door entering={entering} introSeen={introSeen} onEnter={openDoor} onSkip={skipIntro} night={night} onToggleTheme={toggleTheme} /></Suspense>;
}

function NotFound() { return <main className="wrong-door-page page-shell"><div className="wrong-door-illustration" aria-hidden="true"><span className="wrong-door-number">404</span><span className="wrong-door-knob" /></div><p className="eyebrow">{site.notFound.eyebrow}</p><h1>{site.notFound.title}</h1><p className="wrong-door-copy">{site.notFound.body}</p><Link className="text-link" to="/">{site.notFound.returnLabel} <span aria-hidden="true">→</span></Link></main>; }

function AppRoutes({ location }) {
  return <Routes location={location}>
    <Route path="/" element={<Landing />} />
    <Route path="/quick-view" element={<PageRoute component={QuickView} />} />
    <Route path="/room" element={<RoomRoute />} />
    <Route path="/about" element={<PageRoute component={About} />} />
    <Route path="/projects" element={<PageRoute component={Projects} />} />
    <Route path="/experience" element={<PageRoute component={Experience} />} />
    <Route path="/skills" element={<PageRoute component={Skills} />} />
    <Route path="/open-source" element={<PageRoute component={OpenSource} />} />
    <Route path="/contact" element={<PageRoute component={Contact} />} />
    <Route path="*" element={<NotFound />} />
  </Routes>;
}

const Room = lazy(() => import('./scenes/Room.jsx'));
function RoomRoute() { return <Suspense fallback={<div className="loading-scene">Opening the room…</div>}><Room /></Suspense>; }
function PageRoute({ component: Component }) { return <Suspense fallback={<div className="loading-scene">Opening the page…</div>}>{createElement(Component)}</Suspense>; }

export default function App() {
  return <BrowserRouter><ThemeProvider><MainLayout>{(location) => <AppRoutes location={location} />}</MainLayout></ThemeProvider></BrowserRouter>;
}
