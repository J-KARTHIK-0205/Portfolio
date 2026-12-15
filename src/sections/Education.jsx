import Section from '../components/Section.jsx';
import { education } from '../data/portfolio.js';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.title}>
            <article className="card edu">
              <div>
                <h3>{e.title}</h3>
                <p className="school">{e.school}</p>
                <p className="muted">{e.status}</p>
              </div>
              <p className="score">
                <strong>{e.score}</strong>
                <span>{e.scoreLabel}</span>
              </p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
