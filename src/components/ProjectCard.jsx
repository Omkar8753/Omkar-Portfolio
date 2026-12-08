import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { asset } from '../utils/assets.js';

export const statusClass = (status) => status.toLowerCase().replace(/\s+/g, '-');

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        <img src={asset(project.image)} alt={`${project.name} preview`} loading="lazy" width="640" height="400" />
        <span className={`status status--${statusClass(project.status)}`}>{project.status}</span>
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.name}</h3>
        <p className="project-card__desc">{project.description}</p>
        <ul className="badges" aria-label="Tech stack">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-card__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={() => onOpen(project)}>
            View details
          </button>
          {project.github && (
            <a className="icon-btn" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`}>
              <FiGithub aria-hidden="true" />
            </a>
          )}
          {project.demo && (
            <a className="icon-btn" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live demo`}>
              <FiExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
