import { useMemo, useState } from 'react';
import { FiCpu } from 'react-icons/fi';
import { skillCategories } from '../data/skills.js';
import Section from './Section.jsx';

export default function Skills() {
  const categories = useMemo(
    () =>
      skillCategories
        .map((c) => ({ ...c, skills: c.skills.filter((s) => s.enabled !== false) }))
        .filter((c) => c.skills.length > 0),
    []
  );
  const [selected, setSelected] = useState('all');

  const visible = selected === 'all' ? categories : categories.filter((c) => c.id === selected);
  const tabs = [{ id: 'all', name: 'All' }, ...categories];

  return (
    <Section id="skills" title="Skills" subtitle="Technologies and tools I work with." icon={FiCpu}>
      <div className="tabs" role="group" aria-label="Filter skills by category">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab ${selected === t.id ? 'is-active' : ''}`}
            aria-pressed={selected === t.id}
            onClick={() => setSelected(t.id)}
          >
            {t.name}
          </button>
        ))}
      </div>

      {visible.map((cat) => (
        <div key={cat.id} className="skill-group">
          <h3 className="skill-group__title">{cat.name}</h3>
          <ul className="skill-grid">
            {cat.skills.map((s) => (
              <li key={`${cat.id}-${s.name}`} className="skill-card" tabIndex={0}>
                <span
                  className="skill-card__icon"
                  style={{ background: s.color, color: s.dark ? '#0F172A' : '#fff' }}
                  aria-hidden="true"
                >
                  {s.badge}
                </span>
                <span className="skill-card__name">{s.name}</span>
                {s.level && <span className="skill-card__level">{s.level}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}
