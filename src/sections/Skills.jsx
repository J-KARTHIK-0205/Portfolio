import { BrainCircuit, Code2, Database, Globe, Wrench } from 'lucide-react';
import Section from '../components/Section.jsx';
import { skillGroups } from '../data/portfolio.js';

const ICONS = { code: Code2, brain: BrainCircuit, globe: Globe, database: Database, wrench: Wrench };

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" lead="The languages, libraries and tools I work with.">
      <div className="skills-grid">
        {skillGroups.map(({ title, icon, items }) => {
          const Icon = ICONS[icon] || Code2;
          return (
            <article key={title} className="card skill-card">
              <h3><span className="icon-tile"><Icon size={20} /></span>{title}</h3>
              <ul className="chips">
                {items.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
