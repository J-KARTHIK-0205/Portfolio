import Section from '../components/Section.jsx';
import { about, profile } from '../data/portfolio.js';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid">
        <div className="prose">
          {about.paragraphs.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
        </div>
        <aside className="card objective">
          <h3>Career objective</h3>
          <p>{profile.objective}</p>
          <h3>Career interests</h3>
          <ul className="chips">
            {about.interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
