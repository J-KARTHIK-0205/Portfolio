import { useState } from 'react';
import { BrainCircuit, ChartColumn, Database, Flame, Github, Info, Layers, Server, Smartphone } from 'lucide-react';
import Section from '../components/Section.jsx';
import ExternalLink from '../components/ExternalLink.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import { featuredProject as crm, upcomingProjects } from '../data/portfolio.js';

const ICONS = { brain: BrainCircuit, chart: ChartColumn, layers: Layers };

export default function Projects() {
  const [open, setOpen] = useState(false);

  return (
    <Section
      id="projects"
      title="Projects"
      lead={upcomingProjects.length ? 'One completed application, with more on the way.' : 'A full application, from the mobile screens to the database.'}
    >
      <article className="card featured">
        <div className="featured-text">
          <h3>{crm.title}</h3>
          <p>{crm.summary}</p>
          <ul className="chips">{crm.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          <ul className="feature-list">{crm.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="row">
            <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
              <Info size={18} /> Project details
            </button>
            {crm.repos.map((r) => (
              <ExternalLink key={r.url} href={r.url} label={`${crm.title} ${r.label} on GitHub`} className="btn btn-ghost">
                <Github size={18} /> {r.label}
              </ExternalLink>
            ))}
          </div>
        </div>

        <figure className="architecture">
          <div className="node"><Smartphone size={22} /><span><b>Flutter app</b>Dart frontend</span></div>
          <div className="wire" />
          <div className="node"><Server size={22} /><span><b>PHP API</b>Backend and CRUD</span></div>
          <div className="wire" />
          <div className="node-pair">
            <div className="node"><Database size={22} /><span><b>MySQL</b>Records</span></div>
            <div className="node"><Flame size={22} /><span><b>Firebase</b>Authentication</span></div>
          </div>
          <figcaption>How the application fits together</figcaption>
        </figure>
      </article>

      {upcomingProjects.length > 0 && (
      <div className="upcoming-grid">
        {upcomingProjects.map((p) => {
          const Icon = ICONS[p.icon] || Layers;
          return (
            <article key={p.title} className="upcoming">
              <div className="upcoming-top">
                <Icon size={22} />
                <span className="badge">Upcoming</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="muted small">Planned stack: {p.stack.join(', ')}</p>
              <ExternalLink href={p.github} label={`${p.title} GitHub repository`} className="text-link">
                <Github size={16} /> {p.github ? 'View repository' : 'Repository coming soon'}
              </ExternalLink>
            </article>
          );
        })}
      </div>
      )}

      <ProjectModal project={crm} open={open} onClose={() => setOpen(false)} />
    </Section>
  );
}