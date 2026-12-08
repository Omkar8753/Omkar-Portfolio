import { FiBriefcase, FiMapPin } from 'react-icons/fi';
import { experience } from '../data/experience.js';
import Section from './Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Where I have worked." icon={FiBriefcase}>
      {experience.length ? (
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.id} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <article className="card experience-card">
                <header className="card__head">
                  <div>
                    <h3 className="card__title">{job.role}</h3>
                    <p className="card__org">{job.organization}</p>
                  </div>
                  <p className="card__date">
                    {job.start} &ndash; {job.end}
                    {job.end === 'Present' && <span className="status status--current">Current</span>}
                  </p>
                </header>
                {job.location && (
                  <p className="card__meta">
                    <FiMapPin aria-hidden="true" /> {job.location}
                  </p>
                )}
                {job.description && <p>{job.description}</p>}
                {job.responsibilities?.length > 0 && (
                  <div className="experience-card__responsibilities">
                    <h4 className="mini-title">Key responsibilities</h4>
                    <ul className="bullets">
                      {job.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {job.skills?.length > 0 && (
                  <div className="experience-card__skills">
                    <h4 className="mini-title">Skills</h4>
                    <ul className="badges" aria-label="Relevant skills">
                      {job.skills.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty">No experience added yet. Edit src/data/experience.js.</p>
      )}
    </Section>
  );
}
