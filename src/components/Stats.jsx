import { useEffect, useState } from 'react';
import { useReveal, usePrefersReducedMotion } from '../hooks/useScroll.js';

function Counter({ value, suffix, run, reduced }) {
  const [n, setN] = useState(reduced ? value : 0);
  useEffect(() => {
    if (!run) return undefined;
    if (reduced || value === 0) {
      setN(value);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const duration = 1200;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setN(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, value, reduced]);
  return (
    <span>
      {n}
      {suffix}
    </span>
  );
}

export default function Stats({ stats }) {
  const [ref, visible] = useReveal();
  const reduced = usePrefersReducedMotion();
  return (
    <ul ref={ref} className="stats" aria-label="Statistics">
      {stats.map((s) => (
        <li key={s.label} className="stat">
          <strong className="stat__value">
            <Counter value={s.value} suffix={s.suffix} run={visible} reduced={reduced} />
          </strong>
          <span className="stat__label">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
