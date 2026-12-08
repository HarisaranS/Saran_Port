import { profile } from '../data/portfolioData';

const platforms = [
  { name: 'TryHackMe', handle: 'bl4ckn3t', description: 'Hands-on offensive security labs and the PT1 certification path.', url: profile.links.tryhackme },
  { name: 'Hack The Box', handle: 'PROFILE', description: 'Penetration testing machines, network pivoting, and privilege escalation practice.', url: profile.links.hackthebox },
  { name: 'LeetCode', handle: 'HarisaranS', description: 'Data structures, algorithms, and programming problem-solving practice.', url: profile.links.leetcode },
];

export default function Writeups() {
  return (
    <>
      <div className="index-bar"><span>INDEPENDENT THINKING. PRACTICAL SECURITY.</span><span>INDEX / 05</span></div>
      <section className="orbit-head">
        <div>
          <div className="hero-kicker">THE RESEARCH JOURNAL</div>
          <h1>Notes from<br /><span className="serif-italic">the field.</span></h1>
        </div>
        <div className="orbit-badge journal-orbit" aria-hidden="true">
          <svg viewBox="0 0 320 360">
            <path className="journal-frame" d="M160 12A145 145 0 0 1 305 157L319 332H15L8 157A145 145 0 0 1 160 12Z" />
            <circle cx="160" cy="154" r="120" />
            <circle cx="160" cy="154" r="87" />
            <ellipse cx="160" cy="154" rx="40" ry="108" transform="rotate(35 160 154)" />
            <ellipse cx="160" cy="154" rx="40" ry="108" transform="rotate(-35 160 154)" />
            <path d="M42 112L279 197M278 111L42 197" />
            <circle className="orbit-point" cx="251" cy="78" r="12" />
          </svg>
          <span>05</span><small>CURIOSITY — CAPABILITY</small>
        </div>
      </section>
      <div className="sub-stats-row">
        <p>Practice notes and learning paths across web security, Android testing, network security, and programming.</p>
        <div><span className="hero-tag">ACTIVE LABS</span><span className="mono" style={{ color: 'var(--muted)', fontSize: 8, marginLeft: 12 }}>TryHackMe · HTB · PortSwigger</span></div>
      </div>
      <section className="journal-feature card-dark">
        <div className="feature-cover"><span>THE PRACTICE LOG</span><b>04</b></div>
        <div className="feature-copy">
          <span>LEARNING / HANDS-ON SECURITY</span>
          <h2>Learn by testing.<br /><em className="serif-italic">Build by understanding.</em></h2>
          <p>Practical labs and independent projects connect security concepts to real workflows, from web and Android testing to network risk analysis and autonomous incident response.</p>
        </div>
      </section>
      <div className="competition-title"><h2>Practice platforms</h2><span>LABS. PROBLEMS. PROGRESS.</span></div>
      <section className="grid-2" aria-label="Practice platforms">
        {platforms.map((item) => (
          <a key={item.name} href={item.url} target="_blank" rel="noreferrer" className="platform-card card-dark">
            <div><small>{item.handle}</small><h3>{item.name}</h3><p>{item.description}</p></div><span aria-hidden="true">↗</span>
          </a>
        ))}
      </section>
    </>
  );
}
