import { BrandLogo } from './Navbar';

export default function Footer({ onOpenLogin }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="brand" aria-label="ANUFIT Home">
            <BrandLogo size={26} />
            <span className="brand-text">
              <span className="brand-name">ANUFIT</span>
              <span className="brand-sub">GYM-ANU</span>
            </span>
          </a>
          <p className="footer-about">
            Modern strength facility &amp; full-stack MERN gym management platform engineered for seamless member tracking, attendance, and billing.
          </p>
        </div>

        <div>
          <h4>Club</h4>
          <ul>
            <li><a href="#programs">Training Zones</a></li>
            <li><a href="#plans">Membership Plans</a></li>
            <li><a href="#schedule">Class Schedule</a></li>
            <li><a href="#trainers">Coaches</a></li>
          </ul>
        </div>

        <div>
          <h4>Management OS</h4>
          <ul>
            <li><a href="#system">System Preview</a></li>
            <li><a href="#system">QR Attendance</a></li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onOpenLogin('admin')}>
                Admin Login
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={() => onOpenLogin('member')}>
                Member Portal
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4>Visit Us</h4>
          <ul className="contact-list">
            <li>MG Road, Kochi, Kerala</li>
            <li>Mon–Sat: 5:30 AM – 10:30 PM</li>
            <li>Sun: 7:00 AM – 1:00 PM</li>
            <li>hello@anufit.club · +91 98470 00123</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 ANUFIT · GYM-ANU MERN Stack. All rights reserved.</p>
        <a href="#top" className="back-top" aria-label="Back to top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
