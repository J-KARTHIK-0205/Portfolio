import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio.js';
import '../styles/intro.css';

/**
 * Opening animation: the name writes itself in glowing script, a light streak
 * cuts through it, then the blur clears to reveal the site.
 * Click, tap or press any key to skip. Not shown when "reduce motion" is on.
 */
export default function Intro() {
  const skipIntro =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [phase, setPhase] = useState(skipIntro ? 'done' : 'wait'); // wait, go, slash, out, done

  useEffect(() => {
    if (phase === 'done') return undefined;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  useEffect(() => {
    if (skipIntro) return undefined;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let cancelled = false;

    // Wait for the script font (max 1.2s) so the name doesn't jump.
    const fontReady = document.fonts?.load
      ? Promise.race([
          document.fonts.load('64px "Great Vibes"').catch(() => {}),
          new Promise((r) => setTimeout(r, 1200)),
        ])
      : Promise.resolve();

    fontReady.then(() => {
      if (cancelled) return;
      // A skip (click or key) must never be undone by these timers.
      const next = (to) => setPhase((p) => (p === 'out' || p === 'done' ? p : to));
      next('go');
      at(2000, () => next('slash'));
      at(3200, () => next('out'));
      at(4200, () => setPhase('done'));
    });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [skipIntro]);

  useEffect(() => {
    if (phase === 'done') return undefined;
    const skip = () => {
      setPhase('out');
      setTimeout(() => setPhase('done'), 900);
    };
    window.addEventListener('keydown', skip, { once: true });
    return () => window.removeEventListener('keydown', skip);
  }, [phase]);

  if (phase === 'done') return null;

  const classes = ['open', phase !== 'wait' && 'go', (phase === 'slash' || phase === 'out') && 'slash', phase === 'out' && 'out']
    .filter(Boolean)
    .join(' ');

  const skipNow = () => {
    setPhase('out');
    setTimeout(() => setPhase('done'), 900);
  };

  return (
    <div className={classes} onClick={skipNow} role="presentation">
      <h1 className="open-word" aria-label={profile.name}>
        <span className="half top" aria-hidden="true">{profile.name}</span>
        <span className="half bottom" aria-hidden="true">{profile.name}</span>
      </h1>
      <div className="open-streak" aria-hidden="true" />
      <p className="open-skip">Click anywhere to skip</p>
    </div>
  );
}