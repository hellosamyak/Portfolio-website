import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useNavigate, useSearchParams } from 'react-router-dom';
import useParallax from '../hooks/useParallax.js';
import useCameraTo from '../hooks/useCameraTo.js';
import useTheme from '../hooks/useTheme.js';
import site from '../data/site.js';
import roomCopy from '../data/room.js';
import hotspots from './hotspots.js';
import Hotspot from './Hotspot.jsx';
import ParallaxLayer from './ParallaxLayer.jsx';
import AboutPanel from '../components/AboutPanel.jsx';
import RoomBottomMenu from '../components/RoomBottomMenu.jsx';
import BackWall from './objects/BackWall.jsx';
import Window from './objects/Window.jsx';
import Pinboard from './objects/Pinboard.jsx';
import TrophyShelf from './objects/TrophyShelf.jsx';
import Bookshelf from './objects/Bookshelf.jsx';
import Chair from './objects/Chair.jsx';
import Owner from './objects/Owner.jsx';
import Desk from './objects/Desk.jsx';
import Laptop from './objects/Laptop.jsx';
import Lamp from './objects/Lamp.jsx';
import Plant from './objects/Plant.jsx';
import LightOverlay from './objects/LightOverlay.jsx';

const findHotspot = (id) => hotspots.find((item) => item.id === id);

export default function Room() {
  const { night, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pointer = useParallax();
  const viewportRef = useRef(null);
  const sceneRef = useRef(null);
  const camera = useCameraTo({ viewportRef, sceneRef });
  const dragRef = useRef(null);
  const blockClickRef = useRef(false);
  const [aboutOpen, setAboutOpen] = useState(() => searchParams.get('view') !== 'full');
  const [showHint, setShowHint] = useState(() => window.sessionStorage.getItem('roomHintSeen') !== 'true');

  const setCamera = camera.setCamera;
  useLayoutEffect(() => {
    setCamera(aboutOpen ? findHotspot('about') : null);
  }, [aboutOpen, setCamera]);

  useEffect(() => {
    if (!showHint) return undefined;
    window.sessionStorage.setItem('roomHintSeen', 'true');
    const timer = window.setTimeout(() => setShowHint(false), 6000);
    return () => window.clearTimeout(timer);
  }, [showHint]);

  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragRef.current = { startX: event.clientX, startScroll: viewportRef.current.scrollLeft, moved: false };
    blockClickRef.current = false;
  };
  const handlePointerMove = (event) => {
    pointer.onPointerMove(event);
    if (!dragRef.current || event.buttons !== 1) return;
    const distance = event.clientX - dragRef.current.startX;
    if (Math.abs(distance) > 5) dragRef.current.moved = true;
    if (dragRef.current.moved) {
      blockClickRef.current = true;
      viewportRef.current.scrollLeft = dragRef.current.startScroll - distance;
      event.preventDefault();
    }
  };
  const handlePointerUp = () => { dragRef.current = null; };
  const handleClickCapture = (event) => {
    if (!blockClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    blockClickRef.current = false;
  };
  const handleAboutClose = async () => {
    await camera.resetCamera();
    setAboutOpen(false);
    navigate('/room?view=full', { replace: true });
  };

  return <main className="room-page">
    <h1 className="room-page-heading">Samyak’s room</h1>
    <div ref={viewportRef} className="room-viewport" role="region" aria-label="Illustrated room. Use the menu or pan to explore its sections." tabIndex="0" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerLeave={() => { handlePointerUp(); pointer.onPointerLeave(); }} onClickCapture={handleClickCapture}>
      <div className="room-canvas" ref={sceneRef}>
        <motion.svg className="room-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Samyak’s cozy developer room" initial={false} animate={camera.controls} style={{ transformOrigin: '0 0' }}>
          <defs>
            <pattern id="room-paper" width="110" height="110" patternUnits="userSpaceOnUse"><path d="M0 109.5h110M109.5 0v110" stroke="var(--wall-shadow)" strokeWidth="1" opacity=".35" /></pattern>
            <radialGradient id="lamp-glow"><stop offset="0" stopColor="var(--accent-soft)" stopOpacity=".84"/><stop offset=".56" stopColor="var(--accent-soft)" stopOpacity=".3"/><stop offset="1" stopColor="var(--accent-soft)" stopOpacity="0"/></radialGradient>
            <radialGradient id="lamp-spill"><stop offset="0" stopColor="var(--accent-soft)" stopOpacity=".55"/><stop offset="1" stopColor="var(--accent-soft)" stopOpacity="0"/></radialGradient>
            <radialGradient id="room-vignette"><stop offset=".58" stopColor="var(--bg)" stopOpacity="0"/><stop offset="1" stopColor="var(--depth-shadow)" stopOpacity=".42"/></radialGradient>
            <filter id="room-grain-filter"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" stitchTiles="stitch"/></filter>
            <pattern id="room-grain" width="180" height="180" patternUnits="userSpaceOnUse"><rect width="180" height="180" filter="url(#room-grain-filter)" opacity=".3"/></pattern>
          </defs>

          <ParallaxLayer depth={2} pointer={pointer}><BackWall /><Window night={night} onToggleTheme={toggleTheme} /></ParallaxLayer>
          <ParallaxLayer depth={5} pointer={pointer}>
            <Pinboard /><TrophyShelf />
            <Hotspot item={findHotspot('open-source')} firstVisit={showHint} disabled={camera.isMoving} onActivate={camera.cameraTo} />
            <Hotspot item={findHotspot('experience')} firstVisit={showHint} disabled={camera.isMoving} onActivate={camera.cameraTo} />
          </ParallaxLayer>
          <ParallaxLayer depth={8} pointer={pointer}>
            <Bookshelf /><Chair /><Owner /><Desk /><Laptop />
            <Hotspot item={findHotspot('skills')} firstVisit={showHint} disabled={camera.isMoving} onActivate={camera.cameraTo} />
            <Hotspot item={findHotspot('about')} firstVisit={showHint} disabled={camera.isMoving} onActivate={camera.cameraTo} />
            <Hotspot item={findHotspot('projects')} firstVisit={showHint} disabled={camera.isMoving} onActivate={camera.cameraTo} />
          </ParallaxLayer>
          <ParallaxLayer depth={11} pointer={pointer}>
            <Plant /><Lamp />
            <Hotspot item={findHotspot('contact')} firstVisit={showHint} disabled={camera.isMoving} onActivate={camera.cameraTo} />
          </ParallaxLayer>
          <ParallaxLayer depth={14} pointer={pointer}><LightOverlay /></ParallaxLayer>
        </motion.svg>
      </div>
    </div>
    {aboutOpen && <AboutPanel about={site.about} resumeUrl={site.resumeUrl} onClose={handleAboutClose} />}
    <motion.p className="room-first-hint handwritten" role="status" aria-hidden={!showHint} animate={{ opacity: showHint ? 1 : 0 }} transition={{ duration: pointer.reduceMotion ? 0.01 : 0.28 }}>{roomCopy.firstVisitHint}</motion.p>
    <p className="room-pan-hint" aria-hidden="true">{roomCopy.panHint}</p>
    <RoomBottomMenu />
  </main>;
}
