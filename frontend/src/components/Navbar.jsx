import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function BrandLogo({ size = 28 }) {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
        <rect width="36" height="36" rx="7" fill="#C8F135" />
        <path
          d="M9.5 25.5L15.8 10.5H20.2L26.5 25.5H22.4L21.1 22.1H14.9L13.6 25.5H9.5ZM16.1 18.8H19.9L18 13.6L16.1 18.8Z"
          fill="#0A0B0D"
        />
        <rect x="7" y="16.8" width="3.5" height="2.4" rx="1" fill="#0A0B0D" />
        <rect x="25.5" y="16.8" width="3.5" height="2.4" rx="1" fill="#0A0B0D" />
      </svg>
    </span>
  );
}

export default function Navbar({ onOpenLogin, onOpenTrial }) {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('modal-open', menuOpen);
    return () => document.body.classList.remove('modal-open');
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="ANUFIT Home">
          <BrandLogo />
          <span className="brand-text">
            <span className="brand-name">ANUFIT</span>
            <span className="brand-sub">GYM-ANU</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#programs">Programs</a>
          <a href="#system">System</a>
          <a href="#plans">Plans</a>
          <a href="#schedule">Schedule</a>
          <a href="#trainers">Coaches</a>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                Dashboard
              </Link>
              <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onOpenLogin('member')}
              >
                Login
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onOpenTrial({})}
              >
                Join Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav">
          <nav aria-label="Mobile navigation">
            {['programs', 'system', 'plans', 'schedule', 'trainers'].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                {id === 'system'
                  ? 'Management System'
                  : id === 'plans'
                    ? 'Membership Plans'
                    : id === 'schedule'
                      ? 'Schedule & BMI'
                      : id === 'trainers'
                        ? 'Coaches'
                        : 'Programs'}
              </a>
            ))}
            <div className="mobile-nav-actions">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="btn btn-primary btn-block"
                    onClick={() => setMenuOpen(false)}
                  >
                    Open Dashboard
                  </Link>
                  <button
                    type="button"
                    className="btn btn-outline btn-block"
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-outline btn-block"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenLogin('member');
                    }}
                  >
                    Member / Admin Login
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-block"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenTrial({});
                    }}
                  >
                    Start 7-Day Free Trial
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
