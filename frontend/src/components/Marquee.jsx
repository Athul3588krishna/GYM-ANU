const ITEMS = [
  'STRENGTH TRAINING',
  'QR ATTENDANCE',
  'AUTO BILLING & RENEWALS',
  'HIIT CONDITIONING',
  'COACH SCHEDULING',
  'PROGRESS ANALYTICS',
  'PERSONAL COACHING',
  'RECOVERY STUDIO',
];

export default function Marquee() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="marquee-item">
            <span>{label}</span>
            <span className="dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
