import SocialLinks from './SocialLinks.jsx';
import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React and Vite.</p>
        <SocialLinks />
      </div>
    </footer>
  );
}
