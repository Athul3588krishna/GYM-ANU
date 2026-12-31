import { useState } from 'react';
import { apiRequest } from '../api/client';

export default function CtaBanner({ showToast }) {
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = contact.trim();
    if (trimmed.length < 5) {
      showToast('Please enter a valid phone number or email address.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest('/api/inquiries', {
        method: 'POST',
        body: { contact: trimmed, plan: '7-Day Free Pass', source: 'cta-banner' },
      });
      setContact('');
      showToast(`Free 7-day pass saved in MongoDB for ${trimmed}. See you on the floor!`);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="cta-section" id="join">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-copy">
            <p className="cta-kicker">READY WHEN YOU ARE</p>
            <h2 className="cta-title">CLAIM YOUR 7-DAY FREE PASS.</h2>
            <p className="cta-desc">
              Walk in, train with our coaches, and experience the smart QR check-in &amp; member portal firsthand. No card required.
            </p>
          </div>
          <form className="cta-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="quickContact" className="sr-only">
              Phone number or email
            </label>
            <input
              type="text"
              id="quickContact"
              placeholder="Enter phone or email..."
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-dark btn-lg" disabled={submitting}>
              {submitting ? 'Sending...' : 'Get Free Pass'}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
