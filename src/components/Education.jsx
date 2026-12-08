import { FiBookOpen, FiMapPin } from 'react-icons/fi';
import { education } from '../data/education.js';
import Section from './Section.jsx';

export default function Education() {
  return (
    <Section id="education" title="Education" subtitle="My academic background." icon={FiBookOpen}>
      <div className="edu-grid">
        {education.map((e) => {
          const years = [e.start, e.end ? `${e.endLabel ? `${e.endLabel} ` : ''}${e.end}` : ''].filter(Boolean).join(' \u2013 ');
          return (
            <article key={e.id} className="card">
              <header className="card__head">
                <div>
                  <h3 className="card__title">{e.degree}</h3>
                  {e.institution && <p className="card__org">{e.institution}</p>}
                </div>
                {years && <p className="card__date">{years}</p>}
              </header>
              {e.location && (
                <p className="card__meta">
                  <FiMapPin aria-hidden="true" /> {e.location}
                </p>
              )}
              {e.grade && <p className="card__meta">{e.grade}</p>}
              {e.subjectGroups?.length > 0 && (
                <>
                  <h4 className="mini-title">Relevant subjects &amp; areas</h4>
                  <ul className="badges">
                    {e.subjectGroups.map(({ category, topics }) => (
                      <li key={category}>
                        <strong>{category}</strong>
                        {topics.length > 0 && ` (${topics.join(', ')})`}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {e.academicProjects?.length > 0 && (
                <>
                  <h4 className="mini-title">Academic projects</h4>
                  <ul className="bullets">
                    {e.academicProjects.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
