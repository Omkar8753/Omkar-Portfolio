import { useMemo, useState } from 'react';
import { FiCode, FiSearch } from 'react-icons/fi';
import { projects, projectCategories } from '../data/projects.js';
import Section from './Section.jsx';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCategory = category === 'All' || p.category === category;
      const inSearch =
        !q || [p.name, p.description, p.status, ...p.tech].join(' ').toLowerCase().includes(q);
      return inCategory && inSearch;
    });
  }, [category, query]);

  return (
    <Section id="projects" title="Featured Projects" subtitle="Things I have built, am building, or plan to build." icon={FiCode}>
      <div className="toolbar">
        <div className="tabs" role="group" aria-label="Filter projects by category">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              className={`tab ${category === c ? 'is-active' : ''}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="search">
          <FiSearch aria-hidden="true" />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            placeholder="Search projects or tech"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <p className="sr-only" role="status">
        {filtered.length} {filtered.length === 1 ? 'project' : 'projects'} shown
      </p>

      {filtered.length ? (
        <div className="project-grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setSelected} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>No projects match your filters.</p>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
          >
            Clear filters
          </button>
        </div>
      )}

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
