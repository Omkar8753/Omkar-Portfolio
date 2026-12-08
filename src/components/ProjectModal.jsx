import { useEffect, useRef } from 'react';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';
import { asset } from '../utils/assets.js';
import { statusClass } from './ProjectCard.jsx';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.classList.add('no-scroll');

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={dialogRef}>
        <button ref={closeRef} type="button" className="icon-btn modal__close" onClick={onClose} aria-label="Close project details">
          <FiX aria-hidden="true" />
        </button>

        <div className="modal__media">
          {project.video ? (
            <video src={asset(project.video)} controls muted playsInline preload="metadata" poster={asset(project.image)} />
          ) : (
            <img src={asset(project.image)} alt={`${project.name} preview`} width="640" height="400" />
          )}
        </div>

        <div className="modal__body">
          <div className="modal__title-row">
            <h3 id="modal-title">{project.name}</h3>
            <span className={`status status--${statusClass(project.status)}`}>{project.status}</span>
          </div>
          <p>{project.description}</p>

          <h4>Problem solved</h4>
          <p>{project.problem}</p>
          <h4>Solution overview</h4>
          <p>{project.solution}</p>

          <ul className="badges" aria-label="Tech stack">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <div className="modal__actions">
            {project.github ? (
              <a className="btn btn--outline btn--sm" href={project.github} target="_blank" rel="noopener noreferrer">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            ) : (
              <span className="muted-note">GitHub link not added yet</span>
            )}
            {project.demo ? (
              <a className="btn btn--primary btn--sm" href={project.demo} target="_blank" rel="noopener noreferrer">
                <FiExternalLink aria-hidden="true" /> Live demo
              </a>
            ) : (
              <span className="muted-note">Live demo not available yet</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
