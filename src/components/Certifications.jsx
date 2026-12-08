import { FiAward, FiExternalLink } from 'react-icons/fi';
import { certifications } from '../data/certifications.js';
import { asset } from '../utils/assets.js';
import Section from './Section.jsx';

// Hidden completely until you add certifications in src/data/certifications.js
export default function Certifications() {
  if (!certifications.length) return null;
  return (
    <Section id="certifications" title="Certifications" icon={FiAward}>
      <div className="cert-grid">
        {certifications.map((c) => (
          <article key={c.id} className="card cert">
            {c.image && <img src={asset(c.image)} alt={`${c.name} certificate`} loading="lazy" />}
            <h3 className="card__title">{c.name}</h3>
            <p className="card__org">{c.issuer}</p>
            {c.date && <p className="card__meta">{c.date}</p>}
            {c.link && (
              <a className="btn btn--outline btn--sm" href={c.link} target="_blank" rel="noopener noreferrer">
                View certificate <FiExternalLink aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
