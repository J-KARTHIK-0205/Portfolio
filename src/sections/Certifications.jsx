import { Award, ExternalLink as LinkIcon, Plus } from 'lucide-react';
import Section from '../components/Section.jsx';
import { certifications, showPlaceholders } from '../data/portfolio.js';

export default function Certifications() {
  const list = certifications.filter((c) => c.title || showPlaceholders);

  return (
    <Section id="certifications" title="Certifications" lead="Courses and certificates across AI, programming and web development.">
      {list.length === 0 ? (
        <p className="muted">Certificates will be listed here soon.</p>
      ) : (
        <ul className="cert-grid">
          {list.map((c, i) => (
            <li key={`${c.category}-${i}`} className={c.title ? 'cert' : 'cert cert-empty'}>
              <span className="icon-tile">{c.title ? <Award size={20} /> : <Plus size={20} />}</span>
              <div>
                <h3>{c.title || c.category}</h3>
                <p className="muted small">
                  {c.title ? [c.issuer, c.year].filter(Boolean).join(', ') : 'Certificate to be added'}
                </p>
                {c.link && (
                  <a className="text-link" href={c.link} target="_blank" rel="noopener noreferrer">
                    View certificate <LinkIcon size={14} />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
