import { ctfWins } from '../data/portfolioData';

const podiumFinishes = ctfWins.filter((item) => /^[123](st|nd|rd)/i.test(item.rank)).length;
const firstPlaces = ctfWins.filter((item) => /^1st/i.test(item.rank)).length;

export default function CtfWins() {
  return (
    <>
      <div className="index-bar"><span>INDEPENDENT THINKING. PRACTICAL SECURITY.</span><span>INDEX / 03</span></div>
      <section className="orbit-head awards-head">
        <div>
          <div className="hero-kicker">CAPTURE THE FLAG / COMPETITION RECORD</div>
          <h1>Under pressure<br /><span className="serif-italic">on the podium.</span></h1>
        </div>
        <div className="orbit-badge awards-orbit" aria-hidden="true">
          <svg viewBox="0 0 320 320">
            <circle cx="160" cy="160" r="125" />
            <circle cx="160" cy="160" r="92" />
            <ellipse cx="160" cy="160" rx="48" ry="125" transform="rotate(35 160 160)" />
            <ellipse cx="160" cy="160" rx="48" ry="125" transform="rotate(-35 160 160)" />
            <path d="M0 160H320M160 0V320" />
            <circle className="orbit-point" cx="259" cy="84" r="12" />
          </svg>
          <span>03</span><small>CURIOSITY — CAPABILITY</small>
        </div>
      </section>
      <div className="sub-stats-row">
        <p>Curiosity meets the clock. A record of collaborative problem-solving across web security, reverse engineering, cryptography, and beyond.</p>
        <div className="stats-trio">
          <div className="stat-num"><strong>{String(podiumFinishes).padStart(2, '0')}</strong><span>podium finishes</span></div>
          <div className="stat-num"><strong>{String(ctfWins.length).padStart(2, '0')}</strong><span>competition results</span></div>
        </div>
      </div>
      <section className="podium" aria-label="Competition highlights">
        <article><small>WINS</small><b>{String(firstPlaces).padStart(2, '0')}</b><span>FIRST PLACE</span></article>
        <article className="podium-core"><small>PODIUMS</small><b>{String(podiumFinishes).padStart(2, '0')}</b><span>ACROSS {String(ctfWins.length).padStart(2, '0')} EVENTS</span></article>
        <article><small>FOCUS</small><b>5X</b><span>WEB / PWN / REV / OSINT / CRYPTO</span></article>
      </section>
      <div className="competition-title"><h2>The competition record</h2><span>TEAMWORK. CURIOSITY. EXECUTION.</span></div>
      <div className="award-board">
        <div className="board-head"><span>NO.</span><span>RESULT / EVENT</span><span>REWARD / NOTE</span><span>YEAR</span></div>
        {ctfWins.map((win, idx) => (
          <article className="award-row" key={win.title}>
            <b>{String(idx + 1).padStart(2, '0')}</b>
            <div><span className="award-row-label">{win.rank.toUpperCase()}</span><h3>{win.title}</h3></div>
            <p>{win.reward}</p>
            <small>{win.year}</small>
          </article>
        ))}
      </div>
    </>
  );
}
