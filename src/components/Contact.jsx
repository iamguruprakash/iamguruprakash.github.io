import { useEffect, useState } from 'react';
import { profile } from '../portfolioData.js';

export default function Contact() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!message) return undefined;
    const id = setTimeout(() => setMessage(''), 4000);
    return () => clearTimeout(id);
  }, [message]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage('Email address copied.');
    } catch {
      setMessage('Could not copy. Select the address and copy it.');
    }
  };

  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="actions">
          <button className="btn" onClick={copy}>Copy email</button>
          {profile.linkedin && <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
          {profile.github && <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          {profile.phone && <a className="btn" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>}
        </div>
        <p className="copied" role="status">{message}</p>
        <p className="small-print">© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
      </div>
    </footer>
  );
}
