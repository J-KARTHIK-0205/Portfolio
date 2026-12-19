import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import ResumeButton from '../components/ResumeButton.jsx';
import { profile } from '../data/portfolio.js';
import { hero } from '../data/hero.js';

export default function Hero() {
  // Tilts the photo towards the mouse (desktop only)
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty('--ry', `${px * 14}deg`);
    e.currentTarget.style.setProperty('--rx', `${-py * 14}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="home" className="lead-hero">
      <motion.div
        className="container lead-grid"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div>
          <p className="tagline">{hero.tagline}</p>
          <h1 className="lead-name">{profile.name}</h1>
          <p className="lead-intro">{profile.headline} {profile.intro}</p>
          <div className="lead-actions">
            <a href="#projects" className="btn btn-primary">View My Work <ArrowRight size={18} /></a>
            <ResumeButton />
          </div>
          <ul className="lead-meta">
            <li><MapPin size={16} />{hero.location}</li>
            <li className="open-to"><span className="dot" />{hero.status}</li>
          </ul>
        </div>

        <div className="lead-side">
          <div className="avatar" onMouseMove={tilt} onMouseLeave={untilt}>
            <img src={hero.photo} alt={`Portrait of ${profile.name}`} />
          </div>
          <dl className="fact-list">
            {hero.cards.map((c) => (
              <div key={c.label} className="fact">
                <dt>{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}