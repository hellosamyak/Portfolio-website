import { motion, useReducedMotion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useState } from 'react';
import { Link } from 'react-router-dom';
import site from '../data/site.js';
import ownerPortrait from '../assets/me.webp';
import VisitorIcon from './doodles/VisitorIcon.jsx';
import ZigzagArrow from './doodles/ZigzagArrow.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';

export default function Door({ entering, introSeen, onEnter, onSkip, night, onToggleTheme }) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  return <motion.main className={`landing-scene${entering ? ' is-entering' : ''}${hovered ? ' door-hovered' : ''}`} animate={entering ? { scale: reduce ? 1 : 1.16, opacity: reduce ? 0.5 : 0.74 } : { scale: 1, opacity: 1 }} transition={{ duration: reduce ? 0.14 : 0.62, delay: entering && !reduce ? 0.28 : 0, ease: 'easeOut' }} style={{ transformOrigin: '76% 48%' }}>
    <div className="scene-topline"><span className="scene-mark"><span className="mark-dot" /> A PORTFOLIO IN A ROOM</span><span className="scene-actions"><ThemeToggle night={night} onToggle={onToggleTheme} /><Link to="/quick-view" onClick={onSkip} className="skip-link">Skip intro <span aria-hidden="true">↗</span></Link></span></div>
    <svg className="landing-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><pattern id="wall-lines" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M0 99.5H100" stroke="var(--wall-shadow)" strokeWidth="1" opacity=".42" /></pattern><filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="18" stdDeviation="17" floodColor="var(--ink)" floodOpacity=".12" /></filter></defs>
      <rect width="1600" height="900" fill="var(--wall)" /><rect width="1600" height="900" fill="url(#wall-lines)" />
      <path d="M0 665Q400 634 790 666t810-4v238H0z" fill="var(--floor)" />
      <path d="M0 666q400-30 800 0t800-4" fill="none" stroke="var(--ink)" strokeWidth="5" opacity=".24" />
      <path d="M111 0v528m0 0 38-16m-38 16-34-15" fill="none" stroke="var(--ink)" strokeWidth="3" opacity=".12" />
      <motion.g className="door-assembly" style={{ transformOrigin: '1208px 430px' }} animate={entering || introSeen || reduce ? { rotate: 0 } : { rotate: [0, -1, 1, 0] }} transition={{ duration: 0.42, delay: 1.4, ease: 'easeInOut', repeat: entering || introSeen || reduce ? 0 : 1, repeatDelay: 2.2 }}>
        <g className="door-shadow" filter="url(#soft-shadow)"><path d="M1032 153q0-18 19-18h326q20 0 20 20v529q0 20-20 20h-326q-19 0-19-20z" fill="var(--structure)" opacity=".13" transform="translate(18 10)" /></g>
        <g className="door-frame"><path d="M1018 157q0-21 21-21h341q21 0 21 21v538h-383z" fill="var(--structure)" /><path d="M1045 170h328v525h-328z" fill="var(--structure)" /><path d="M1073 195h275v475h-275z" fill="none" stroke="var(--surface)" strokeWidth="4" opacity=".35" /><path d="M1074 443h274" stroke="var(--ink)" strokeWidth="4" opacity=".2" /><circle cx="1314" cy="444" r="9" fill="var(--accent-soft)" /><path d="M1055 695h354" stroke="var(--ink)" strokeWidth="7" opacity=".18" /></g>
        <motion.g className="door-leaf" style={{ transformOrigin: '1045px 430px', transformStyle: 'preserve-3d', transformPerspective: 900 }} animate={entering ? (reduce ? { opacity: 0.45 } : { rotateY: -68 }) : { rotateY: 0, opacity: 1 }} transition={{ duration: reduce ? 0.14 : 0.66, ease: 'easeOut' }}><path d="M1045 170h328v525h-328z" fill="var(--door)" stroke="var(--structure)" strokeWidth="7" /><path d="M1073 195h275v475h-275z" fill="none" stroke="var(--surface)" strokeWidth="4" opacity=".35" /><path d="M1056 437h297" stroke="var(--structure)" strokeWidth="4" opacity=".35" /><circle cx="1316" cy="444" r="9" fill="var(--accent-soft)" /></motion.g>
      </motion.g>
      <g transform="translate(0 28)"><path d="M1155 134q0-58 57-58t57 58" fill="none" stroke="var(--structure)" strokeWidth="8" /><circle cx="1212" cy="119" r="61" fill="var(--surface)" stroke="var(--accent-soft)" strokeWidth="11" /><image href={ownerPortrait} x="1163" y="70" width="98" height="98" preserveAspectRatio="xMidYMid slice" clipPath="circle(49px at 49px 49px)" /></g>
      <path d="M0 829h1600" stroke="var(--structure)" strokeWidth="2" opacity=".12" />
    </svg>
    <div className="visitor-wrap"><VisitorIcon /></div>
    <ZigzagArrow alreadySeen={introSeen} />
    <button className={`door-hotspot${hovered ? ' door-hotspot-active' : ''}`} onClick={onEnter} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)} aria-label="Knock and enter Samyak's room" disabled={entering}>
      <span className="door-nameplate"><span className="plate-copy"><strong className="display-copy">{hovered ? 'Knock to enter →' : site.landingTitle}</strong></span><span className="plate-mark" aria-hidden="true">↗</span></span>
    </button>
    <motion.div className="camera-wash" initial={false} animate={entering ? { opacity: reduce ? 0.04 : 0.14 } : { opacity: 0 }} transition={{ duration: reduce ? 0.14 : 0.38, delay: entering && !reduce ? 0.3 : 0, ease: 'easeOut' }} />
  </motion.main>;
}


