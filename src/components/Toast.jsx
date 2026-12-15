import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { showToastEvent } from './notify.js';

export default function Toast() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    let timer;
    const onToast = (e) => {
      setMessage(e.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(''), 4000);
    };
    window.addEventListener(showToastEvent, onToast);
    return () => {
      window.removeEventListener(showToastEvent, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div className="toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}>
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
