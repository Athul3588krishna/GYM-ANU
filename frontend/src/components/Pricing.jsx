import { useState } from 'react';
import { PLANS } from '../data/gymData';

export default function Pricing({ onOpenTrial }) {
  const [billing, setBilling] = useState('monthly');

  return (
    <section className="section" id="plans">
      <div className="container">
        <div className="section-head centered">
          <p className="section-kicker">03 / MEMBERSHIP TIERS</p>
          <h2 className="section-title">
            CLEAR PLANS. <span className="accent">ZERO HIDDEN FEES.</span>
          </h2>
          <p className="section-desc">
            Every membership includes QR floor access, workout logging, and automated digital billing receipts.
          </p>

          <div className="billing-toggle" role="group" aria-label="Billing frequency">
            <button
              type="button"
              className={`toggle-btn ${billing === 'monthly' ? 'active' : ''}`}
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`toggle-btn ${billing === 'annual' ? 'active' : ''}`}
              aria-pressed={billing === 'annual'}
              onClick={() => setBilling('annual')}
            >
              Annual <span className="save-tag">SAVE 20%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => (
            <article key={plan.id} className={`plan-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <span className="popular-pill">MOST POPULAR</span>}
              <div className="plan-header">
                <p className="plan-tier">{plan.tier}</p>
                <div className="plan-price">
                  <span className="currency">₹</span>
                  <span className="amount">{billing === 'annual' ? plan.annual : plan.monthly}</span>
                  <span className="period">/mo</span>
                </div>
                <p className="plan-note">
                  {billing === 'annual' ? plan.annualNote : plan.monthlyNote}
                </p>
              </div>
              <ul className="plan-features">
                {plan.features.map((feat) => (
                  <li key={feat}>
                    <span className="check" aria-hidden="true" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'} btn-block`}
                onClick={() => onOpenTrial({ plan: plan.id })}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
