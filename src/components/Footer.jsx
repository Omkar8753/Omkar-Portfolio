import { profile } from '../data/profile.js';
import SocialLinks from './SocialLinks.jsx';

export default function Footer({ links }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="brand__logo">{profile.initials}</span>
          <p>{profile.name}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__nav">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
        <p className="footer__copy">
          &copy; {year} {profile.name}. All rights reserved.{' '}
          <a href="#home" className="footer__top">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}
