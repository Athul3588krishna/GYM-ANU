import { TESTIMONIALS } from '../data/gymData';

export default function Testimonials() {
  return (
    <section className="section section-alt" id="stories">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-kicker">07 / MEMBER STORIES</p>
            <h2 className="section-title">
              PROVEN ON THE <span className="accent">FLOOR</span>
            </h2>
          </div>
          <p className="section-desc">
            Real outcomes from members and gym managers running their daily rhythm on GYM-ANU.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <article key={t.name} className="quote-card">
              <div className="quote-top">
                <span className="result-chip">{t.chip}</span>
                <span className="stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              </div>
              <blockquote>{t.quote}</blockquote>
              <div className="quote-author">
                <span className="avatar" aria-hidden="true">
                  {t.initials}
                </span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
