import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import Section from '../components/Section.jsx';
import ExternalLink from '../components/ExternalLink.jsx';
import { buildMailLink } from '../components/SocialLinks.jsx';
import { links } from '../data/portfolio.js';

// "https://www.linkedin.com/in/name" becomes "linkedin.com/in/name"
const pretty = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact() {
  const mail = buildMailLink(links.email);
  const rows = [
    { label: 'Email', value: links.email, href: mail },
    { label: 'LinkedIn', value: pretty(links.linkedin), href: links.linkedin },
    { label: 'GitHub', value: pretty(links.github), href: links.github },
  ];

  return (
    <Section id="contact" title="Contact me" lead="Have an internship, project or question in mind? Write to me.">
      <div className="contact-layout">
        <div>
          <p className="contact-status"><span className="dot" />Open to internships</p>
          <p className="contact-big">
            I am open to internships and placement opportunities in AI, software and full-stack development.
          </p>
          <div className="contact-cta">
            <ExternalLink href={mail} label="Email me" className="btn btn-primary">
              <Mail size={18} /> Email me
            </ExternalLink>
            <ExternalLink href={links.linkedin} label="LinkedIn" className="btn btn-ghost">
              <Linkedin size={18} /> LinkedIn
            </ExternalLink>
          </div>
        </div>

        <ul className="contact-rows">
          {rows.map(({ label, value, href }) => (
            <li key={label}>
              <ExternalLink href={href} label={`${label}: ${value || 'not added yet'}`} className="contact-row">
                <span>
                  <span className="contact-label">{label}</span>
                  <span className="contact-value">{value || 'To be added'}</span>
                </span>
                <ArrowUpRight size={22} />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}