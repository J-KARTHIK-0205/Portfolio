import { useState } from 'react';
import { BrainCircuit, ChartColumn, Github, Info, Layers } from 'lucide-react';
import Section from '../components/Section.jsx';
import ExternalLink from '../components/ExternalLink.jsx';
import { CodeWindow, CodeViewer } from '../components/CodeShowcase.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import { featuredProject as crm, upcomingProjects } from '../data/portfolio.js';
import { codeFiles, codeIsSample } from '../data/codeSamples.js';

const ICONS = { brain: BrainCircuit, chart: ChartColumn, layers: Layers };

export default function Projects() {
  const [open, setOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);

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

        <div className="code-figure">
          <CodeWindow files={codeFiles} isSample={codeIsSample} onOpen={() => setCodeOpen(true)} />
        </div>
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

      <CodeViewer files={codeFiles} repos={crm.repos} isSample={codeIsSample} open={codeOpen} onClose={() => setCodeOpen(false)} />
      <ProjectModal project={crm} open={open} onClose={() => setOpen(false)} />
    </Section>
  );
}