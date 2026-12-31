import { useEffect, useState } from 'react';

function AnimatedStat({ target, decimals = 0, suffix = '', label }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId;
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  const formatted = decimals
    ? `${val.toFixed(decimals)}${suffix}`
    : `${Math.round(val).toLocaleString('en-IN')}${suffix}`;

  return (
    <div className="stat-item">
      <span className="stat-value">{formatted}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Hero({ onOpenTrial }) {
  return (
    <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true">
        <img src="/images/hero-gym.jpg" alt="" width="1600" height="900" decoding="async" />
        <div className="hero-scrim" />
      </div>

      <div className="container hero-content">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            <span>EST. 2026 &nbsp;·&nbsp; MERN STACK GYM MANAGEMENT PLATFORM</span>
          </div>

          <h1 className="hero-title">
            <span>TRAIN HARD.</span>
            <span className="accent">MANAGE SMART.</span>
          </h1>

          <p className="hero-subtitle">
            Built for serious athletes and modern gym owners. Precision strength training paired with automated memberships, QR attendance, billing, and real-time MongoDB analytics.
          </p>

          <div className="hero-cta-group">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => onOpenTrial({})}>
              Start 7-Day Free Trial
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <a href="#system" className="btn btn-outline btn-lg">
              Explore System Console
            </a>
          </div>
        </div>

        <div className="hero-stats" aria-label="Club highlights">
          <AnimatedStat target={1240} suffix="+" label="Active Members" />
          <AnimatedStat target={45} suffix="+" label="Pro Stations" />
          <AnimatedStat target={18} label="Certified Coaches" />
          <AnimatedStat target={99.4} decimals={1} suffix="%" label="QR Check-in Uptime" />
        </div>
      </div>
    </section>
  );
}
