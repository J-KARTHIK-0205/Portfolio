import { Github, Linkedin, Mail } from 'lucide-react';
import ExternalLink from './ExternalLink.jsx';
import { links } from '../data/portfolio.js';

export default function SocialLinks({ withText = false }) {
  const items = [
    { label: 'GitHub', href: links.github, Icon: Github },
    { label: 'LinkedIn', href: links.linkedin, Icon: Linkedin },
    { label: 'Email', href: links.email && `mailto:${links.email}`, Icon: Mail },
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
