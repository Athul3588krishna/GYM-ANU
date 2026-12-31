import { TRAINERS } from '../data/gymData';

export default function Trainers({ onOpenTrial }) {
  return (
    <section className="section" id="trainers">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-kicker">06 / COACHING STAFF</p>
            <h2 className="section-title">
              LED BY <span className="accent">SPECIALISTS</span>
            </h2>
          </div>
          <p className="section-desc">
            Every coach manages athlete progress, batch rosters, and check-in streaks directly through the ANUFIT trainer portal.
          </p>
        </div>

        <div className="trainers-grid">
          {TRAINERS.map((trainer) => (
            <article key={trainer.name} className="trainer-card">
              <div className="trainer-media">
                <img src={trainer.image} alt={trainer.alt} loading="lazy" width="600" height="800" />
                <div className="trainer-overlay">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onOpenTrial({ note: trainer.note })}
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
              <div className="trainer-info">
                <div className="trainer-top">
                  <h3>{trainer.name}</h3>
                  <span className="mono-muted">{trainer.exp}</span>
                </div>
                <p className="trainer-role">{trainer.role}</p>
                <div className="trainer-tags">
                  {trainer.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
