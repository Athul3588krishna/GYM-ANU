import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginModal({ open, initialRole = 'member', onClose, showToast }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [roleTab, setRoleTab] = useState(initialRole);
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [plan, setPlan] = useState('Pro Performance');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setRoleTab(initialRole);
    setMode('login');
  }, [initialRole, open]);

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
    if (!email.trim() || !password.trim()) {
      showToast('Please enter your email and password.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      let user;
      if (mode === 'register' && roleTab === 'member') {
        user = await register({ name: name.trim(), email: email.trim(), password, plan });
        showToast(`Welcome to ANUFIT, ${user.name}!`);
      } else {
        user = await login(email.trim(), password);
        showToast(`Signed in as ${user.name} (${user.role}).`);
      }
      onClose();
      setName('');
      setEmail('');
      setPassword('');
      navigate('/dashboard');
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
      aria-labelledby="loginModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <button type="button" className="modal-close" aria-label="Close login modal" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <p className="section-kicker">GYM-ANU PORTAL</p>
        <h2 className="modal-title" id="loginModalTitle">
          {mode === 'register' ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="modal-sub">
          {mode === 'register'
            ? 'Register your member account stored securely in MongoDB.'
            : 'Sign in with JWT auth to access your dashboard and live club data.'}
        </p>

        <div className="role-tabs" role="tablist" aria-label="Login role">
          <button
            type="button"
            className={`role-tab ${roleTab === 'member' ? 'active' : ''}`}
            role="tab"
            aria-selected={roleTab === 'member'}
            onClick={() => setRoleTab('member')}
          >
            Member
          </button>
          <button
            type="button"
            className={`role-tab ${roleTab === 'admin' ? 'active' : ''}`}
            role="tab"
            aria-selected={roleTab === 'admin'}
            onClick={() => {
              setRoleTab('admin');
              setMode('login');
            }}
          >
            Admin / Coach
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          {mode === 'register' && roleTab === 'member' && (
            <>
              <div className="field">
                <label htmlFor="regName">Full Name</label>
                <input
                  id="regName"
                  type="text"
                  placeholder="e.g. Arjun Nair"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="regPlan">Membership Plan</label>
                <select id="regPlan" value={plan} onChange={(e) => setPlan(e.target.value)}>
                  <option value="Starter">Starter (₹1,299/mo)</option>
                  <option value="Pro Performance">Pro Performance (₹2,499/mo)</option>
                  <option value="Elite Coaching">Elite Coaching (₹4,499/mo)</option>
                </select>
              </div>
            </>
          )}

          <div className="field">
            <label htmlFor="loginEmail">Email Address</label>
            <input
              id="loginEmail"
              type="email"
              placeholder={roleTab === 'admin' ? 'admin@anufit.club' : 'member@anufit.club'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="loginPassword">Password</label>
            <input
              id="loginPassword"
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={submitting}>
            {submitting
              ? 'Please wait...'
              : mode === 'register'
                ? 'Create Member Account'
                : roleTab === 'admin'
                  ? 'Sign In to Admin Console'
                  : 'Sign In to Member Portal'}
          </button>

          {roleTab === 'member' && (
            <p className="form-hint">
              {mode === 'register' ? 'Already have an account? ' : 'New member? '}
              <button
                type="button"
                className="inline-link-btn"
                onClick={() => setMode((m) => (m === 'register' ? 'login' : 'register'))}
              >
                {mode === 'register' ? 'Sign in' : 'Create account'}
              </button>
            </p>
          )}
          {roleTab === 'admin' && (
            <p className="form-hint">
              Admin credentials are verified directly from <code>backend/.env</code>.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
