import { useState } from 'react';
import { SCHEDULE_DATA } from '../data/gymData';

const DAYS = Object.keys(SCHEDULE_DATA);

export default function ScheduleAndBmi({ onOpenTrial, showToast }) {
  const [day, setDay] = useState('MON');
  const [booked, setBooked] = useState(() => new Set());
  const [height, setHeight] = useState(174);
  const [weight, setWeight] = useState(72);
  const [goal, setGoal] = useState('lean');

  const classes = SCHEDULE_DATA[day] || [];

  const hM = height / 100;
  const bmi = weight / (hM * hM);
  let cat = 'Healthy Weight';
  let catClass = 'normal';
  if (bmi < 18.5) {
    cat = 'Underweight';
    catClass = 'under';
  } else if (bmi >= 25 && bmi < 30) {
    cat = 'Overweight';
    catClass = 'over';
  } else if (bmi >= 30) {
    cat = 'High BMI';
    catClass = 'obese';
  }
  const markerPct = Math.max(2, Math.min(98, ((bmi - 15) / 25) * 100));

  const maintenance = Math.round(weight * 30.5);
  let targetKcal = maintenance;
  let recPlan = 'Pro Performance';
  let recDesc = 'Balanced strength blocks + 2 weekly HIIT conditioning sessions.';
  if (goal === 'lean') {
    targetKcal = Math.max(1450, maintenance - 400);
    recPlan = bmi >= 28 ? 'Elite Coaching' : 'Pro Performance';
    recDesc =
      bmi >= 28
        ? 'Guided 1-on-1 fat-loss programming, macro coaching, and weekly check-ins.'
        : 'Progressive resistance training paired with high-output turf HIIT.';
  } else if (goal === 'muscle') {
    targetKcal = maintenance + 300;
    recPlan = bmi < 20 ? 'Elite Coaching' : 'Pro Performance';
    recDesc = 'Hypertrophy overload cycles with calorie surplus tracking in the portal.';
  } else {
    targetKcal = maintenance;
    recPlan = 'Starter';
    recDesc = 'Full strength floor + QR workout logging with monthly mobility check-ins.';
  }

  function reserveClass(cls) {
    const key = `${day}-${cls.time}-${cls.name}`;
    setBooked((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    showToast(`Seat reserved for ${cls.name} (${day} · ${cls.time}).`);
  }

  return (
    <section className="section section-alt" id="schedule">
      <div className="container">
        <div className="utility-grid">
          <div className="utility-card">
            <div className="utility-head">
              <div>
                <p className="section-kicker">04 / BATCH SCHEDULE</p>
                <h2 className="utility-title">
                  RESERVE YOUR <span className="accent">SPOT</span>
                </h2>
              </div>
              <span className="mono-muted">LIVE SEATS</span>
            </div>

            <div className="day-tabs" role="tablist" aria-label="Select day of week">
              {DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={day === d}
                  className={`day-tab ${day === d ? 'active' : ''}`}
                  onClick={() => setDay(d)}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="schedule-list" aria-live="polite">
              {classes.map((cls) => {
                const key = `${day}-${cls.time}-${cls.name}`;
                const isBooked = booked.has(key);
                const spots = Math.max(0, cls.spots - (isBooked ? 1 : 0));
                return (
                  <div key={key} className="class-row">
                    <div className="class-time">
                      {cls.time}
                      <small>{cls.dur}</small>
                    </div>
                    <div className="class-info">
                      <h3>{cls.name}</h3>
                      <p>{cls.coach}</p>
                    </div>
                    <div className="class-right">
                      <span className={`spots-label ${spots <= 3 ? 'low' : ''}`}>
                        {isBooked ? 'Reserved' : `${spots} spots left`}
                      </span>
                      <button
                        type="button"
                        className={`btn btn-sm ${isBooked ? 'btn-outline' : 'btn-primary'}`}
                        disabled={isBooked}
                        onClick={() => reserveClass(cls)}
                      >
                        {isBooked ? 'Booked' : 'Reserve'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="utility-card">
            <div className="utility-head">
              <div>
                <p className="section-kicker">05 / QUICK ASSESSMENT</p>
                <h2 className="utility-title">
                  BMI &amp; GOAL <span className="accent">FINDER</span>
                </h2>
              </div>
              <span className="mono-muted">INSTANT</span>
            </div>

            <div className="bmi-form">
              <div className="slider-group">
                <div className="slider-label">
                  <label htmlFor="heightRange">Height</label>
                  <span className="mono-val">{height} cm</span>
                </div>
                <input
                  id="heightRange"
                  type="range"
                  min="140"
                  max="210"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                />
              </div>

              <div className="slider-group">
                <div className="slider-label">
                  <label htmlFor="weightRange">Weight</label>
                  <span className="mono-val">{weight} kg</span>
                </div>
                <input
                  id="weightRange"
                  type="range"
                  min="40"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                />
              </div>

              <div className="goal-group">
                <span className="goal-label">Primary Goal</span>
                <div className="goal-pills" role="group" aria-label="Select fitness goal">
                  {[
                    ['lean', 'Fat Loss'],
                    ['muscle', 'Muscle Gain'],
                    ['athletic', 'Athletic Fit'],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className={`goal-pill ${goal === id ? 'active' : ''}`}
                      onClick={() => setGoal(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bmi-result">
              <div className="bmi-score-row">
                <div>
                  <span className="kpi-label">Your BMI</span>
                  <div className="bmi-number">{bmi.toFixed(1)}</div>
                </div>
                <div className="bmi-status-wrap">
                  <span className={`bmi-badge ${catClass}`}>{cat}</span>
                  <span className="mono-muted">
                    Est. target: {targetKcal.toLocaleString('en-IN')} kcal/day
                  </span>
                </div>
              </div>

              <div className="bmi-scale" aria-hidden="true">
                <div className="bmi-zones">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="bmi-marker" style={{ left: `${markerPct}%` }} />
              </div>
              <div className="bmi-scale-labels" aria-hidden="true">
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>40</span>
              </div>

              <div className="bmi-rec">
                <p>
                  Recommended track: <strong>{recPlan}</strong> — {recDesc}
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onOpenTrial({ plan: recPlan })}
                >
                  Start This Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
