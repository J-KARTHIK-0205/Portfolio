import { CalendarDays, GraduationCap, Presentation, Rocket, Terminal, Trophy } from 'lucide-react';
import Section from '../components/Section.jsx';
import { achievements, showPlaceholders } from '../data/portfolio.js';

const ICONS = { graduation: GraduationCap, calendar: CalendarDays, rocket: Rocket, terminal: Terminal, presentation: Presentation };

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="achievement-list">
        {achievements
          .filter((a) => a.items.length || showPlaceholders)
          .map(({ category, icon, items }) => {
            const Icon = ICONS[icon] || Trophy;
            return (
              <li key={category}>
                <h3><Icon size={20} />{category}</h3>
                {items.length ? (
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                ) : (
                  <p className="muted">Details to be added.</p>
                )}
              </li>
            );
          })}
      </ul>
    </Section>
  );
}
