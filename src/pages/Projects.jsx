import { useState } from 'react';
import aegisPreview from '../assets/reference-project-helios.png';
import sniperPreview from '../assets/sn1p3rnetx-repo.png';
import forensicsPreview from '../assets/forensics-workbench.png';
import academyPreview from '../assets/cybersecurity-academy.png';
import { projects, ctfWins, certifications } from '../data/portfolioData';

const visuals = { aegis: aegisPreview, sn1p3rnetx: sniperPreview, forensics: forensicsPreview, academy: academyPreview };

function movePreview(event) {
  if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const preview = event.currentTarget;
  const bounds = preview.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  preview.style.setProperty('--preview-x', `${x * 100}%`);
  preview.style.setProperty('--preview-y', `${y * 100}%`);
  preview.style.setProperty('--preview-tilt-x', `${(0.5 - y) * 10}deg`);
  preview.style.setProperty('--preview-tilt-y', `${(x - 0.5) * 12}deg`);
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? projects : projects.filter((item) => item.category === filter);

  return (
    <>
      <section className="orbit-head">
        <div>
          <div className="hero-kicker">SELECTED WORK / SECURITY ENGINEERING</div>
          <h1>Ideas into<br /><span className="serif-italic">infrastructure.</span></h1>
        </div>
        <div className="orbit-badge projects-orbit" aria-hidden="true"><svg viewBox="0 0 320 320"><circle cx="160" cy="160" r="125"/><circle cx="160" cy="160" r="92"/><ellipse cx="160" cy="160" rx="48" ry="125" transform="rotate(35 160 160)"/><ellipse cx="160" cy="160" rx="48" ry="125" transform="rotate(-35 160 160)"/><path d="M0 160H320M160 0V320"/><circle className="orbit-point" cx="259" cy="84" r="12"/></svg><span>01</span><small>CURIOSITY — CAPABILITY</small></div>
      </section>
      <div className="sub-stats-row">
        <p>Tools, platforms, and experiments built at the intersection of security and software. Designed to solve problems beyond the lab.</p>
        <div className="stats-trio">
          <div className="stat-num"><strong>{String(projects.length).padStart(2, '0')}</strong><span>selected systems</span></div>
          <div className="stat-num"><strong>{String(ctfWins.length).padStart(2, '0')}</strong><span>competition results</span></div>
          <div className="stat-num"><strong>{String(certifications.length).padStart(2, '0')}</strong><span>credentials</span></div>
        </div>
      </div>
      <div className="filter-row">
        <div className="filter-options" aria-label="Filter projects">
          <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All projects</button>
          <button type="button" aria-pressed={filter === 'oss'} onClick={() => setFilter('oss')}>Open source</button>
          <button type="button" aria-pressed={filter === 'labs'} onClick={() => setFilter('labs')}>Learning &amp; labs</button>
        </div>
        <span className="filter-count" role="status">{String(filtered.length).padStart(2, '0')} systems / selected work</span>
      </div>
      <section className="project-showcase" aria-label="Selected projects">
        {filtered.map((project) => {
          const idx = projects.indexOf(project);
          const featured = idx === 0;
          return (
            <article className={`project-tile project-tile--${project.artwork} ${featured ? 'featured' : ''}`} key={project.title}>
              <div className={`project-visual project-visual--${project.artwork}`} onPointerMove={movePreview}>
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <div className="project-preview-window">
                  <div className="project-window-chrome"><i aria-hidden="true">•••</i><small>{project.title.toLowerCase().replaceAll(' ', '-')}</small></div>
                  <img src={visuals[project.artwork]} alt={`${project.title} project preview`} />
                </div>
                <small>{project.label || project.year || 'PROJECT'} / {featured ? 'Research build' : 'Selected work'}</small>
              </div>
              <div className="project-copy">
                <p>{project.stack.slice(0, 2).join(' / ').toUpperCase()}</p>
                {featured ? <h2>{project.title}</h2> : <h3>{project.title}</h3>}
                <p className="project-summary">{project.summary}</p>
                {featured && <ul className="project-highlights">{project.highlights.map((point) => <li key={point}>{point}</li>)}</ul>}
                <div className="project-stack">{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</div>
                {project.github && <a className="project-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>↗</a>}
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
