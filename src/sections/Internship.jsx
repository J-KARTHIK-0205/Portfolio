import { Building2, CalendarDays } from 'lucide-react';
import Section from '../components/Section.jsx';
import { internship as job, showPlaceholders } from '../data/portfolio.js';

export default function Internship() {
  const organization = job.organization || (showPlaceholders && 'Organization to be added');
  const duration = job.duration || (showPlaceholders && 'Duration to be added');

  return (
    <Section id="internship" title="Internship experience">
      <article className="card intern">
        <div className="intern-head">
          <h3>{job.role}</h3>
          <p className="school">{job.project}</p>
          <ul className="meta">
            {organization && <li><Building2 size={16} />{organization}</li>}
            {duration && <li><CalendarDays size={16} />{duration}</li>}
          </ul>
          <p className="muted">{job.summary}</p>
        </div>
        <ul className="highlights">
          {job.highlights.map((h) => (
            <li key={h.title}>
              <h4>{h.title}</h4>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
      </article>
    </Section>
  );
}
