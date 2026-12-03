import { useState } from 'react';
import { profile, education } from '../portfolioData.js';
import { asset, useIndiaTime, tilt, untilt } from '../hooks.js';
import PixelName from './PixelName.jsx';

function Portrait() {
  const [missing, setMissing] = useState(!profile.photo);
  return (
    <figure className="portrait" onPointerMove={tilt} onPointerLeave={untilt}>
      {missing ? (
        <div className="placeholder" role="img" aria-label={`Initials of ${profile.name}`}>{profile.initials}</div>
      ) : (
        <img src='publicprofile-photo.jpg.png' alt={`Portrait of ${profile.name}`} width="480" height="600" onError={() => setMissing(true)} />
      )}
    </figure>
  );
}

export default function Hero({ theme }) {
  const time = useIndiaTime();
  return (
    <section className="hero wrap" id="top">
      <PixelName text={profile.name} theme={theme} />
      <div className="hero-text">
        {profile.availability && <p className="availability">{profile.availability}</p>}
        <h1 aria-label={profile.headline}>
          {profile.headline.split(' ').map((word, i) => (
            <span key={i} aria-hidden="true"><span className="word" style={{ animationDelay: `${i * 70}ms` }}>{word}</span>{' '}</span>
          ))}
        </h1>
        <p className="lede">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#work">See my projects</a>
          {profile.github && <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          {profile.linkedin && <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
          {profile.resume && <a className="btn" href={asset(profile.resume)} download>Download resume</a>}
        </div>
      </div>
      <Portrait />
      <dl className="facts">
        <div><dt>Studying</dt><dd>B.Tech CSE (AI &amp; DS)</dd></div>
        <div><dt>University</dt><dd>{education[0].place}</dd></div>
        <div><dt>Batch</dt><dd>{education[0].years}</dd></div>
        <div><dt>{profile.location}</dt><dd className="tabular">{time} IST</dd></div>
      </dl>
    </section>
  );
}
