import { useReveal } from '../hooks/useScroll.js';

// Shared wrapper: consistent spacing, heading and scroll-reveal for every section.
export default function Section({ id, title, subtitle, icon: Icon, children, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <header className="section__head">
          <h2 id={`${id}-title`} className="section__title">
            {Icon && <Icon aria-hidden="true" className="section__icon" />}
            {title}
          </h2>
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
