import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPhone } from 'react-icons/fa';
import { profile } from '../data/profile.js';

// Only renders links that are configured, so there are never dead icons.
export default function SocialLinks({ className = '', contact = false }) {
  const items = [
    { key: 'github', label: 'GitHub', href: profile.social.github, Icon: FaGithub },
    { key: 'linkedin', label: 'LinkedIn', href: profile.social.linkedin, Icon: FaLinkedin },
    { key: 'instagram', label: 'Instagram', href: profile.social.instagram, Icon: FaInstagram },
    { key: 'email', label: 'Email', href: contact ? `mailto:${profile.contactEmail}` : (profile.email ? `mailto:${profile.email}` : ''), Icon: FaEnvelope },
    {
      key: 'phone',
      label: 'Call Omkarnath',
      title: `Call Omkarnath: ${profile.phone}`,
      href: profile.phone ? `tel:+91${profile.phone}` : '',
      Icon: FaPhone,
    },
  ].filter((i) => i.href);

  return (
    <ul className={`social ${className}`} aria-label="Social links">
      {items.map(({ key, label, title = label, href, Icon }) => (
        <li key={key}>
          <a
            className="social__link"
            href={href}
            aria-label={label}
            title={title}
            {...(key === 'github' || key === 'linkedin' || key === 'instagram' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
