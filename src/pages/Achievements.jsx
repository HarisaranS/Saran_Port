import { certifications } from '../data/portfolioData';
import pt1Certificate from '../assets/cert-pt1.png';
import ndeCertificate from '../assets/cert-nde.png';
import apisecCertificate from '../assets/cert-apiseccp.png';
import jrPenetrationTesterCertificate from '../assets/cert-jr-penetration-tester.png';
import blueTeamJuniorAnalystCertificate from '../assets/cert-blue-team-junior-analyst.png';
import securityPlusTrainingCertificate from '../assets/cert-security-plus-training.png';

const tracks = ['Application security', 'Offensive & defensive operations'];
const certificateImages = {
  pt1: pt1Certificate,
  nde: ndeCertificate,
  apiseccp: apisecCertificate,
  jrPenetrationTester: jrPenetrationTesterCertificate,
  blueTeamJuniorAnalyst: blueTeamJuniorAnalystCertificate,
  securityPlusTraining: securityPlusTrainingCertificate,
};

export default function Achievements() {
  return (
    <>
      <section className="orbit-head">
        <div>
          <div className="hero-kicker">THE LEARNING NEVER STOPS</div>
          <h1>Practice makes<br /><span className="serif-italic">credible.</span></h1>
        </div>
        <div className="orbit-badge credential-orbit" aria-hidden="true">
          <svg viewBox="0 0 320 320">
            <circle cx="160" cy="160" r="110" />
            <circle cx="160" cy="160" r="78" />
            <ellipse cx="160" cy="160" rx="37" ry="110" transform="rotate(5 160 160)" />
            <ellipse cx="160" cy="160" rx="110" ry="42" transform="rotate(-8 160 160)" />
            <path d="M45 42L275 278M275 42L45 278" />
            <circle className="orbit-point" cx="270" cy="164" r="11" />
          </svg>
          <span>02</span><small>CURIOSITY — CAPABILITY</small>
        </div>
      </section>
      <div className="sub-stats-row">
        <p>A growing collection of hands-on certifications and training. Each one represents time spent learning, breaking things, and understanding how to build them better.</p>
        <div className="credential-count"><b>{String(certifications.length).padStart(2, '0')}</b><span>featured<br />credentials</span><span>{tracks[0]}<br />{tracks[1]}</span></div>
      </div>
      <div className="filter-row"><span className="filter-count">EXPLORE THE COLLECTION</span><span className="filter-count">Select a certificate to view</span></div>
      <section className="credential-wall" aria-label="Professional credentials">
        {certifications.map((cert, idx) => (
          <article className="credential-tile" key={cert.name}>
            <div className={`credential-img ${cert.artwork ? 'has-certificate' : ''}`}>
              <span>{String(idx + 1).padStart(2, '0')}</span>
              {cert.artwork ? <img src={certificateImages[cert.artwork]} alt={`${cert.name} certificate`} /> : <><b>{cert.issuer.slice(0, 1)}</b><small>{cert.issuer}</small></>}
            </div>
            <div className="credential-copy">
              <small>{cert.focus}</small>
              <h2>{cert.name}</h2>
              <p>{cert.issuer}</p>
              <a href={cert.link ?? certificateImages[cert.artwork]} target="_blank" rel="noreferrer"><i>View certificate ↗</i></a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
