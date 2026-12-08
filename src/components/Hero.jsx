import { useEffect, useState } from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { profile } from '../data/profile.js';
import { asset } from '../utils/assets.js';
import { usePrefersReducedMotion } from '../hooks/useScroll.js';
import SocialLinks from './SocialLinks.jsx';

// Types out each role, pauses, deletes, then moves to the next one.
function useTyping(words, reduced) {
  const [text, setText] = useState(reduced ? words[0] : '');
  useEffect(() => {
    if (reduced) {
      setText(words[0]);
      return undefined;
    }
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      const word = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      setText(word.slice(0, charIndex));
      let delay = deleting ? 40 : 85;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [words, reduced]);
  return text;
}

const CODE_LINES = [
  ['kw', 'const'],
  ['fn', ' developer'],
  ['op', ' = {'],
];

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const typed = useTyping(profile.typingRoles, reduced);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__greeting">Hello, I&apos;m</p>
          <h1 id="hero-title" className="hero__name">
            {profile.firstName} <span className="accent">{profile.lastName}</span>
          </h1>
          <p className="hero__role" aria-label={profile.role}>
            <span aria-hidden="true">
              {typed}
              <span className="caret" />
            </span>
            <span className="sr-only">{profile.typingRoles.join(', ')}</span>
          </p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects <FiArrowRight aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--outline">
              Contact Me
            </a>
            <a href={asset(profile.resume)} download className="btn btn--ghost">
              Download Resume <FiDownload aria-hidden="true" />
            </a>
          </div>
          <SocialLinks className="hero__social" />
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__glow" />
          <div className="hero__photo">
            <img src={asset(profile.profileImage)} alt="" width="400" height="480" />
          </div>
          <div className="code-card">
            <div className="code-card__bar">
              <span /> <span /> <span />
            </div>
            <pre>
              {CODE_LINES.map(([cls, t], i) => (
                <span key={i} className={`tok-${cls}`}>
                  {t}
                </span>
              ))}
              {'\n'}
              <span className="tok-key">  learning</span>
              <span className="tok-op">: </span>
              <span className="tok-str">&apos;every day&apos;</span>
              <span className="tok-op">,</span>
              {'\n'}
              <span className="tok-key">  builds</span>
              <span className="tok-op">: </span>
              <span className="tok-str">&apos;web apps&apos;</span>
              <span className="tok-op">,</span>
              {'\n'}
              <span className="tok-op">{'}'}</span>
            </pre>
          </div>
          <span className="float-chip float-chip--a">&lt;/&gt;</span>
          <span className="float-chip float-chip--b">{'{ }'}</span>
          <span className="float-chip float-chip--c">Py</span>
          <p className="hero__quote">
            {profile.quote.split('\n').map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
