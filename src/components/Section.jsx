import { motion } from 'framer-motion';

/** Page section with a heading that fades in as it scrolls into view. */
export default function Section({ id, title, lead, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p>{lead}</p>}
        </div>
        {children}
      </motion.div>
    </section>
  );
}
