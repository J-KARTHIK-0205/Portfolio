import { Github, Linkedin, Mail } from 'lucide-react';
import ExternalLink from './ExternalLink.jsx';
import { links } from '../data/portfolio.js';

// The message that appears ready-written when a visitor clicks the Email button.
// Edit the wording here. Use \n for a new line.
const EMAIL_SUBJECT = 'Getting in touch from your portfolio';
const EMAIL_BODY =
  'Hello Karthik,\n\n' +
  'I came across your portfolio and would like to get in touch with you.\n\n' +
  '[Write your message here]\n\n' +
  'Regards,\n' +
  '[Your name]';

export function buildMailLink(email) {
  if (!email) return '';
  const subject = encodeURIComponent(EMAIL_SUBJECT);
  const body = encodeURIComponent(EMAIL_BODY);
  // Gmail addresses open Gmail's compose window in a new tab.
  // Any other address falls back to the visitor's default email app.
  return email.endsWith('@gmail.com')
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`
    : `mailto:${email}?subject=${subject}&body=${body}`;
}

export default function SocialLinks({ withText = false }) {
  const items = [
    { label: 'GitHub', href: links.github, Icon: Github },
    { label: 'LinkedIn', href: links.linkedin, Icon: Linkedin },
    { label: 'Email', href: buildMailLink(links.email), Icon: Mail },
  ];
  return (
    <ul className="socials">
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <ExternalLink href={href} label={label} className={withText ? 'btn btn-ghost' : 'icon-btn'}>
            <Icon size={18} />
            {withText && <span>{label}</span>}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}