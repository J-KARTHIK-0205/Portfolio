import { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';

/** Uses the native <dialog>, which handles focus trapping and the Escape key. */
export default function ProjectModal({ project, open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="modal"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="modal-title"
    >
      <div className="modal-body">
        <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label="Close project details">
          <X size={18} />
        </button>
        <h3 id="modal-title">{project.title}</h3>
        <p>{project.summary}</p>
        <h4>What I did</h4>
        <ul className="ticks">
          {project.details.map((d) => (
            <li key={d}><Check size={16} />{d}</li>
          ))}
        </ul>
        <h4>Features</h4>
        <ul className="chips">
          {project.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </dialog>
  );
}
