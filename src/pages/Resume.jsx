import { useState } from 'react';
import { profile, education, internships, projects, ctfWins, certifications, skills } from '../data/portfolioData';

const socialLinks = [
  [profile.email, `mailto:${profile.email}`],
  [profile.phone, `tel:${profile.phone}`],
  ['LinkedIn', profile.links.linkedin],
  ['GitHub', profile.links.github],
  ['TryHackMe', profile.links.tryhackme],
  ['Hack The Box', profile.links.hackthebox],
];
const skillGroups = [
  ['Programming', skills.programming],
  ['Security tools', skills.tools],
  ['Security domains', skills.domains],
];

export default function Resume() {
  const [showResume, setShowResume] = useState(false);

  return (
    <div className="about-grid">
      <aside className="about-aside">
        <div className="mono">04 / THE PERSON BEHIND THE WORK</div>
        <div className="sage-box"><div className="monogram">hs.</div><div className="mono">HARISARAN / S</div></div>
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
        <div className="stats-trio">
          <div className="stat-num"><strong>{String(ctfWins.length).padStart(2, '0')}</strong><span>CTF results</span></div>
          <div className="stat-num"><strong>{String(certifications.length).padStart(2, '0')}</strong><span>credentials</span></div>
          <div className="stat-num"><strong>8.23</strong><span>CGPA</span></div>
        </div>
        <button type="button" className="sage-btn" aria-expanded={showResume} aria-controls="resume-document" onClick={() => setShowResume((visible) => !visible)}>
          <span>{showResume ? 'HIDE RESUME' : 'VIEW RESUME'}</span><span aria-hidden="true">{showResume ? '−' : '↗'}</span>
        </button>
        <div className="grid-2">
          {socialLinks.map(([label, url]) => <a key={label} href={url} target={url.startsWith('http') ? '_blank' : undefined} rel={url.startsWith('http') ? 'noreferrer' : undefined} className="hero-tag" style={{ justifyContent: 'center', padding: 9 }}>{label}</a>)}
        </div>
      </aside>

      <div className="resume-content">
        {showResume && (
          <section id="resume-document" className="resume-document" aria-labelledby="resume-document-title">
            <div className="resume-document-heading">
              <div>
                <span className="mono">FULL CV / PDF</span>
                <h2 id="resume-document-title">Resume</h2>
              </div>
              <a href="/Harisaran_S.pdf" target="_blank" rel="noreferrer">Open full size <span aria-hidden="true">↗</span></a>
            </div>
            <iframe title="Harisaran S resume" src="/Harisaran_S.pdf#toolbar=1&navpanes=0&view=FitH" />
          </section>
        )}

        <section className="resume-section">
          <header><span>01</span><h2>Profile</h2></header>
          <p className="profile-statement">{profile.bio}</p>
        </section>

        <section className="resume-section">
          <header><span>02</span><h2>Experience</h2></header>
          {internships.map((item) => (
            <article className="resume-entry" key={item.company}>
              <small>{item.period.toUpperCase()}</small>
              <h3>{item.role}</h3>
              <p className="company">{item.company}</p>
              <p>{item.description}</p>
              <div className="project-stack">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </section>

        <section className="resume-section">
          <header><span>03</span><h2>Selected projects</h2></header>
          <div className="resume-projects">
            {projects.map((project) => (
              <article key={project.title}>
                <small>{project.year || project.label || 'PROJECT'} / {project.stack.slice(0, 2).join(' · ')}</small>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                {project.github && <a href={project.github} target="_blank" rel="noreferrer">Explore on GitHub ↗</a>}
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <header><span>04</span><h2>Technical toolkit</h2></header>
          {skillGroups.map(([group, items]) => (
            <div key={group} style={{ marginBottom: 17 }}>
              <p className="mono" style={{ color: 'var(--accent)', fontSize: 8, marginBottom: 8, textTransform: 'uppercase' }}>{group}</p>
              <div className="skill-list">{items.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <header><span>05</span><h2>Education</h2></header>
          {education.map((item) => (
            <article className="education-card" key={item.institution} style={{ marginBottom: 8 }}>
              <div><span className="mono">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p></div>
              <strong>{item.score.replace('CGPA: ', '')}</strong>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
