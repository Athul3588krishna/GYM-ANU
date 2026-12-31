import { PROGRAMS } from '../data/gymData';

export default function Programs({ onOpenTrial }) {
  return (
    <section className="section" id="programs">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-kicker">01 / TRAINING ZONES</p>
            <h2 className="section-title">
              ENGINEERED FOR <span className="accent">RESULTS</span>
            </h2>
          </div>
          <p className="section-desc">
            Four specialized training environments designed around progressive overload, metabolic conditioning, guided coaching, and structured recovery.
          </p>
        </div>

        <div className="programs-grid">
          {PROGRAMS.map((program) => (
            <article key={program.id} className="program-card">
              <div className="program-media">
                <img src={program.image} alt={program.alt} loading="lazy" width="800" height="600" />
                <span className="program-tag">{program.tag}</span>
              </div>
              <div className="program-body">
                <div className="program-meta">{program.meta}</div>
                <h3>{program.title}</h3>
                <p>{program.desc}</p>
                <button
                  type="button"
                  className="card-link"
                  onClick={() => onOpenTrial({ note: program.note })}
                >
                  {program.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
