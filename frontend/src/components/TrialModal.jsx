import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

export default function TrialModal({ open, initialPlan, note, onClose, showToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState(initialPlan || 'Pro Performance');
  const [batch, setBatch] = useState('Evening (5–9 PM)');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialPlan) setPlan(initialPlan);
  }, [initialPlan, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      showToast('Please fill in your name, phone, and email.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest('/api/inquiries', {
        method: 'POST',
        body: {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          plan,
          batch,
          source: 'modal',
        },
      });
      showToast(`Free pass saved for ${name.trim()} (${plan} · ${batch}).`);
      setName('');
      setPhone('');
      setEmail('');
      onClose();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trialModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <button type="button" className="modal-close" aria-label="Close free trial modal" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <p className="section-kicker">7-DAY FREE TRIAL</p>
        <h2 className="modal-title" id="trialModalTitle">
          Start Training Today
        </h2>
        <p className="modal-sub">
          {note
            ? `Inquiry pre-filled for: ${note}.`
            : 'Book your complimentary pass and guided floor tour in under a minute.'}
        </p>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <div className="field">
              <label htmlFor="trialName">Full Name</label>
              <input
                id="trialName"
                type="text"
                placeholder="e.g. Arjun Nair"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="trialPhone">Phone Number</label>
              <input
                id="trialPhone"
                type="tel"
                placeholder="+91 98470 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="trialEmail">Email Address</label>
            <input
              id="trialEmail"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="trialPlan">Preferred Plan</label>
              <select id="trialPlan" value={plan} onChange={(e) => setPlan(e.target.value)}>
                <option value="Starter">Starter (₹1,299/mo)</option>
                <option value="Pro Performance">Pro Performance (₹2,499/mo)</option>
                <option value="Elite Coaching">Elite Coaching (₹4,499/mo)</option>
                <option value="Free Trial Tour">Just a 7-Day Free Trial</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="trialBatch">Preferred Batch</label>
              <select id="trialBatch" value={batch} onChange={(e) => setBatch(e.target.value)}>
                <option value="Morning (6–9 AM)">Morning (6–9 AM)</option>
                <option value="Midday (11 AM–3 PM)">Midday (11 AM–3 PM)</option>
                <option value="Evening (5–9 PM)">Evening (5–9 PM)</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={submitting}>
            {submitting ? 'Confirming...' : 'Confirm Free Pass'}
          </button>
        </form>
      </div>
    </div>
  );
}
