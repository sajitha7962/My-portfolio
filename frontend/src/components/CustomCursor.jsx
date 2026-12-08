import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only custom cursor that reacts to interactive buttons and project previews.
 * Disabled automatically on touch devices and when prefers-reduced-motion is active.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default'); // 'default' | 'button' | 'project'

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);

    function handleMove(event) {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest('[data-cursor="project"]')) {
        setCursorVariant('project');
      } else if (target.closest('a, button, [role="tab"], [data-cursor="button"]')) {
        setCursorVariant('button');
      } else {
        setCursorVariant('default');
      }
    }

    function handleLeave() {
      setVisible(false);
    }

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const size = cursorVariant === 'project' ? 68 : cursorVariant === 'button' ? 42 : 22;

  return (
    <motion.div
      className={`custom-cursor custom-cursor--${cursorVariant}`}
      aria-hidden="true"
      style={{
        x,
        y,
        width: size,
        height: size,
      }}
      animate={{
        width: size,
        height: size,
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {cursorVariant === 'project' && <span className="custom-cursor-label">VIEW</span>}
    </motion.div>
  );
}
