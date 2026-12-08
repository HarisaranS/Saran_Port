import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/portfolioData';

const roleTitles = ['Penetration Tester', 'Security Engineer', 'CTF Player', 'Security Researcher'];

export default function Home() {
  const [typedRole, setTypedRole] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedRole(roleTitles[0]);
      return undefined;
    }

    let roleIndex = 0;
    let position = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      const currentRole = roleTitles[roleIndex];
      if (deleting) {
        position -= 1;
        setTypedRole(currentRole.slice(0, position));
        if (position === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roleTitles.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, 28);
        return;
      }

      position += 1;
      setTypedRole(currentRole.slice(0, position));
      if (position === currentRole.length) {
        deleting = true;
        timer = window.setTimeout(tick, 1400);
        return;
      }
      timer = window.setTimeout(tick, 48);
    };

    timer = window.setTimeout(tick, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="home-page" id="home-content">
      <section className="hero-split" aria-labelledby="home-title">
        <div className="hero-copy">
          <div className="hero-kicker">HELLO EARTH / WELCOME TO MY CORNER OF THE INTERNET</div>
          <h1 className="hero-title" id="home-title">
            Harisaran<br /><span className="serif-italic">S.</span>
          </h1>
          <div className="hero-whoami"><span>&gt; whoami</span>&nbsp; <strong aria-label={roleTitles.join(', ')}>{typedRole}</strong><span className="terminal-cursor" aria-hidden="true" /></div>
          <p className="hero-lead">Curiosity is the starting point.<br />Building a safer web is the goal.</p>
          <p className="hero-bio">{profile.bio}</p>
          <div className="hero-cta-row">
            <Link to="/projects" className="btn-pill btn-accent">Explore my work <span aria-hidden="true">↗</span></Link>
            <Link to="/resume">More about me <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-tags" aria-label="Areas of focus">
            <span className="hero-tag">Web &amp; API Security</span>
            <span className="hero-tag">AI Autonomous SOC</span>
            <span className="hero-tag">Penetration Testing</span>
          </div>
        </div>
      </section>
      <div className="impact-bottom">
        <span>SECURITY-MINDED. BUILDER AT HEART.</span>
        <a href={`mailto:${profile.email}`}>• Open to opportunities ↗</a>
      </div>
    </div>
  );
}
