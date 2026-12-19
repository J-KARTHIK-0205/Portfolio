import { useEffect, useRef } from 'react';

/** Soft glow that follows the mouse. Desktop mouse only, off for reduced motion. */
export default function CursorEffects() {
  const glow = useRef(null);

  useEffect(() => {
    const ok =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return undefined;

    const g = glow.current;
    const move = (e) => {
      g.style.setProperty('--x', `${e.clientX}px`);
      g.style.setProperty('--y', `${e.clientY}px`);
      g.classList.add('on');
    };
    const leave = () => g.classList.remove('on');

    window.addEventListener('mousemove', move, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return <div ref={glow} className="fx-glow" aria-hidden="true" />;
}