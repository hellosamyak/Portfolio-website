import { useCallback, useRef, useState } from 'react';
import { useAnimationControls, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function useCameraTo({ viewportRef, sceneRef }) {
  const controls = useAnimationControls();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const busyRef = useRef(false);
  const [isMoving, setIsMoving] = useState(false);

  const getPose = useCallback((target) => {
    if (!target) return { x: 0, y: 0, scale: 1, opacity: 1 };
    const viewport = viewportRef.current?.getBoundingClientRect();
    const scene = sceneRef.current?.getBoundingClientRect();
    if (!viewport || !scene) return { x: 0, y: 0, scale: 1, opacity: 1 };

    const unit = Math.max(scene.width / 1600, scene.height / 900);
    const cropX = (scene.width - 1600 * unit) / 2;
    const cropY = (scene.height - 900 * unit) / 2;
    const centerX = (target.x + target.width / 2) * 16 * unit - cropX;
    const centerY = (target.y + target.height / 2) * 9 * unit - cropY;
    const targetWidth = target.width * 16 * unit;
    const targetHeight = target.height * 9 * unit;
    const scale = Math.min(4.5, (viewport.width * 0.6) / targetWidth, (viewport.height * 0.58) / targetHeight);
    return {
      x: viewport.width / 2 - centerX * scale + viewportRef.current.scrollLeft,
      y: viewport.height / 2 - centerY * scale + viewportRef.current.scrollTop,
      scale,
      opacity: 1,
    };
  }, [sceneRef, viewportRef]);

  const setCamera = useCallback((target) => controls.set(getPose(target)), [controls, getPose]);

  const cameraTo = useCallback(async (target) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setIsMoving(true);
    const pose = getPose(target);
    await controls.start(reduceMotion
      ? { ...pose, x: 0, y: 0, scale: 1, opacity: 0.45, transition: { duration: 0.14, ease: 'easeOut' } }
      : { ...pose, transition: { duration: 0.7, ease: 'easeOut' } });
    if (target.route) navigate(target.route);
  }, [controls, getPose, navigate, reduceMotion]);

  const resetCamera = useCallback(async () => {
    if (viewportRef.current) {
      viewportRef.current.scrollLeft = 0;
      viewportRef.current.scrollTop = 0;
    }
    if (reduceMotion) {
      await controls.start({ opacity: 0, transition: { duration: 0.12, ease: 'easeOut' } });
      controls.set({ x: 0, y: 0, scale: 1, opacity: 0 });
      await controls.start({ opacity: 1, transition: { duration: 0.12, ease: 'easeOut' } });
    } else {
      await controls.start({ x: 0, y: 0, scale: 1, opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } });
    }
    busyRef.current = false;
    setIsMoving(false);
  }, [controls, reduceMotion, viewportRef]);

  return { controls, cameraTo, resetCamera, setCamera, isMoving, reduceMotion };
}
