import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Types and erases each role in turn. */
export default function TypedRoles({ roles }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = roles[index];

  useEffect(() => {
    if (reduced) return undefined;
    let delay = deleting ? 40 : 75;
    if (!deleting && length === word.length) delay = 1600;
    const timer = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setLength((n) => n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [length, deleting, word, roles.length, reduced]);

  return (
    <p className="roles">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true">
        {reduced ? roles.join(' / ') : word.slice(0, length)}
        {!reduced && <span className="caret" />}
      </span>
    </p>
  );
}
