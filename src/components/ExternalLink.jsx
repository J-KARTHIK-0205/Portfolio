import { notify } from './notify.js';

/**
 * Opens `href` in a new tab. If the link hasn't been configured yet,
 * it renders a button that says so, so nothing on the page is a dead link.
 */
export default function ExternalLink({ href, label, className, children }) {
  if (!href) {
    return (
      <button type="button" className={`${className} is-empty`} aria-label={`${label} (link not added yet)`} onClick={() => notify(`The ${label} link hasn't been added yet.`)}>
        {children}
      </button>
    );
  }
  const isMail = href.startsWith('mailto:');
  return (
    <a className={className} href={href} aria-label={label} target={isMail ? undefined : '_blank'} rel={isMail ? undefined : 'noopener noreferrer'}>
      {children}
    </a>
  );
}
