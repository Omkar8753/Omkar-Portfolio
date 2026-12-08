import { FiMapPin, FiMail, FiBookOpen, FiDownload, FiTarget } from 'react-icons/fi';
import { profile } from '../data/profile.js';
import { education } from '../data/education.js';
import { asset } from '../utils/assets.js';
import Section from './Section.jsx';
import Stats from './Stats.jsx';

export default function About() {
  const edu = education[0];
  const eduLine = edu ? `${edu.degree}${edu.end ? ` (${edu.endLabel ? `${edu.endLabel} ` : ''}${edu.end})` : ''}` : '';

  return (
    <Section id="about" title="About Me" subtitle="A little about who I am and where I am heading.">
      <div className="about">
        <figure className="about__photo">
          <img src={asset(profile.profileImage)} alt={`Portrait of ${profile.name}`} loading="lazy" width="400" height="480" />
        </figure>

        <div className="about__text">
          {profile.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="about__facts">
            <li>
              <FiMapPin aria-hidden="true" /> {profile.location}
            </li>
            {eduLine && (
              <li>
                <FiBookOpen aria-hidden="true" /> {eduLine}
              </li>
            )}
            <li>
              <FiMail aria-hidden="true" /> <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
          </ul>

          <div className="about__lists">
            <div>
              <h3 className="mini-title">
                <FiTarget aria-hidden="true" /> Learning goals
              </h3>
              <ul className="bullets">
                {profile.about.learningGoals.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mini-title">Interests</h3>
              <ul className="chips">
                {profile.about.interests.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>

          <a className="btn btn--outline btn--sm" href={asset(profile.resume)} download>
            Download Resume <FiDownload aria-hidden="true" />
          </a>
        </div>

        <Stats stats={profile.stats} />
      </div>
    </Section>
  );
}
