import { useState } from 'react';
import {
  DEMO_MEMBERS,
  INITIAL_INVOICES,
  INITIAL_REVENUE_BARS,
  SCAN_POOL,
} from '../data/gymData';

const INITIAL_FEED = [
  { name: 'Arjun Nair', sub: 'Pro · Iron Floor', time: '2m ago' },
  { name: 'Sneha Menon', sub: 'Elite · Turf Lab', time: '5m ago' },
  { name: 'Faisal Ahmed', sub: 'Starter · Cardio', time: '9m ago' },
  { name: 'Divya Thomas', sub: 'Pro · Mobility', time: '14m ago' },
];

const INITIAL_ATTENDANCE = [
  { name: 'Karthik Varma', sub: 'QR Verified · Gate 01', time: 'Just now' },
  { name: 'Lakshmi Suresh', sub: 'QR Verified · Gate 02', time: '3m ago' },
  { name: 'Nikhil Jose', sub: 'QR Verified · Gate 01', time: '6m ago' },
];

export default function SystemConsole({ onOpenLogin, showToast }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [activeBar, setActiveBar] = useState(INITIAL_REVENUE_BARS[INITIAL_REVENUE_BARS.length - 1]);
  const [memberSearch, setMemberSearch] = useState('');
  const [memberFilter, setMemberFilter] = useState('all');
  const [reminded, setReminded] = useState(() => new Set());
  const [floorCount, setFloorCount] = useState(64);
  const [totalCheckins, setTotalCheckins] = useState(186);
  const [scanIdx, setScanIdx] = useState(0);
  const [overviewFeed, setOverviewFeed] = useState(INITIAL_FEED);
  const [attendanceFeed, setAttendanceFeed] = useState(INITIAL_ATTENDANCE);

  const filteredMembers = DEMO_MEMBERS.filter((m) => {
    const matchStatus = memberFilter === 'all' || m.status === memberFilter;
    const q = memberSearch.trim().toLowerCase();
    const matchQuery = !q || m.name.toLowerCase().includes(q) || m.plan.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  function handleSimulateScan() {
    const member = SCAN_POOL[scanIdx % SCAN_POOL.length];
    const nextFloor = Math.min(95, floorCount + 1);
    setScanIdx((i) => i + 1);
    setFloorCount(nextFloor);
    setTotalCheckins((c) => c + 1);
    setAttendanceFeed((prev) => [{ name: member.name, sub: member.zone, time: 'Just now' }, ...prev].slice(0, 4));
    setOverviewFeed((prev) => [{ name: member.name, sub: member.plan, time: 'Just now' }, ...prev].slice(0, 4));
    showToast(`${member.name} checked in via QR (${nextFloor}/95 on floor).`);
  }

  function handleRemind(name) {
    setReminded((prev) => {
      const next = new Set(prev);
      next.add(name);
      return next;
    });
    showToast(`Renewal reminder queued for ${name} via WhatsApp & Email.`);
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'members', label: 'Members' },
    { id: 'billing', label: 'Billing' },
    { id: 'attendance', label: 'Attendance' },
  ];

  return (
    <section className="section section-alt" id="system">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-kicker">02 / GYM-ANU OS</p>
            <h2 className="section-title">
              ONE PLATFORM. <span className="accent">FULL CONTROL.</span>
            </h2>
          </div>
          <p className="section-desc">
            Zero spreadsheets. Zero missed renewals. Preview the live interactive workspace here — or sign in to manage real MongoDB records inside the Admin Dashboard.
          </p>
        </div>

        <div className="system-grid">
          <div className="system-sidebar">
            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <h3>Member Lifecycle Control</h3>
                  <p>Track active plans, renewals, frozen memberships, and assigned trainers from one searchable MongoDB directory.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="5" height="5" x="3" y="3" rx="1" />
                    <rect width="5" height="5" x="16" y="3" rx="1" />
                    <rect width="5" height="5" x="3" y="16" rx="1" />
                    <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
                    <path d="M12 7v3a2 2 0 0 1-2 2H7" />
                  </svg>
                </div>
                <div>
                  <h3>Instant QR Check-In Logs</h3>
                  <p>Contactless floor entry with live occupancy analytics and check-in counters synced straight to Express APIs.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <line x1="2" x2="22" y1="10" y2="10" />
                  </svg>
                </div>
                <div>
                  <h3>Automated Billing &amp; Reminders</h3>
                  <p>GST-ready digital invoices, UPI payment tracking, pending dues overview, and one-click renewal reminders.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-3 3" />
                  </svg>
                </div>
                <div>
                  <h3>JWT Auth &amp; Role Security</h3>
                  <p>Protected admin routes with bcrypt-hashed passwords, role-based access middleware, and persistent member sessions.</p>
                </div>
              </div>
            </div>

            <div className="system-ctas">
              <button type="button" className="btn btn-primary" onClick={() => onOpenLogin('admin')}>
                Open Admin Portal
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onOpenLogin('member')}>
                Member Portal
              </button>
            </div>
          </div>

          <div className="console-shell" aria-label="Interactive Gym Management Console Preview">
            <div className="console-topbar">
              <div className="console-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="console-address">
                <span className="pulse-dot small" />
                <span>gym-anu.local / admin-console</span>
              </div>
              <span className="console-badge">LIVE DEMO</span>
            </div>

            <div className="console-tabs" role="tablist" aria-label="Management modules">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`console-tab ${activeTab === tab.id ? 'active' : ''}`}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="console-panel">
                <div className="kpi-row">
                  <div className="kpi-card">
                    <span className="kpi-label">Active Members</span>
                    <span className="kpi-value">1,248</span>
                    <span className="kpi-delta positive">↑ 8.4% mo</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Monthly Revenue</span>
                    <span className="kpi-value">₹8.42L</span>
                    <span className="kpi-delta positive">↑ 12.1% mo</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Today Check-ins</span>
                    <span className="kpi-value">{totalCheckins}</span>
                    <span className="kpi-delta">Peak 6–8 PM</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Expiring (7d)</span>
                    <span className="kpi-value warn">24</span>
                    <span className="kpi-delta warn">Action needed</span>
                  </div>
                </div>

                <div className="console-split">
                  <div className="chart-card">
                    <div className="card-top">
                      <span className="card-label">Revenue Trend (₹ Lakhs)</span>
                      <span className="mono-muted">
                        {activeBar.month}: {activeBar.val}
                      </span>
                    </div>
                    <div className="bar-chart" aria-label="Monthly revenue bar chart">
                      {INITIAL_REVENUE_BARS.map((bar) => (
                        <button
                          key={bar.month}
                          type="button"
                          className={`bar-col ${activeBar.month === bar.month ? 'active' : ''}`}
                          style={{ '--h': bar.height }}
                          onMouseEnter={() => setActiveBar(bar)}
                          onClick={() => setActiveBar(bar)}
                        >
                          <span className="bar-fill" />
                          <span className="bar-lbl">{bar.month[0]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="feed-card">
                    <div className="card-top">
                      <span className="card-label">Live Check-ins</span>
                      <span className="mono-accent">● LIVE</span>
                    </div>
                    <ul className="feed-list">
                      {overviewFeed.map((item, idx) => (
                        <li key={`${item.name}-${idx}`}>
                          <div>
                            <strong>{item.name}</strong>
                            <span>{item.sub}</span>
                          </div>
                          <span className="feed-time">{item.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'members' && (
              <div className="console-panel">
                <div className="member-toolbar">
                  <input
                    type="search"
                    className="console-search"
                    placeholder="Search member or plan..."
                    aria-label="Search members"
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                  />
                  <div className="filter-pills" role="group" aria-label="Filter members by status">
                    {['all', 'Active', 'Expiring', 'Frozen'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        className={`filter-pill ${memberFilter === status ? 'active' : ''}`}
                        onClick={() => setMemberFilter(status)}
                      >
                        {status === 'all' ? 'All' : status}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="table-wrap">
                  <table className="console-table">
                    <thead>
                      <tr>
                        <th>Member</th>
                        <th>Plan</th>
                        <th>Batch</th>
                        <th>Renewal</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMembers.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '24px' }}>
                            No members match your current filter.
                          </td>
                        </tr>
                      ) : (
                        filteredMembers.map((m) => (
                          <tr
                            key={m.name}
                            onClick={() =>
                              showToast(`${m.name} · ${m.plan} (${m.status}) — next renewal: ${m.renewal}`)
                            }
                          >
                            <td><strong>{m.name}</strong></td>
                            <td>{m.plan}</td>
                            <td>{m.batch}</td>
                            <td>{m.renewal}</td>
                            <td>
                              <span className={`status-badge ${m.status.toLowerCase()}`}>
                                {m.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="console-panel">
                <div className="kpi-row three">
                  <div className="kpi-card">
                    <span className="kpi-label">Collected (MTD)</span>
                    <span className="kpi-value">₹7.84L</span>
                    <span className="kpi-delta positive">93.1% paid</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Pending Invoices</span>
                    <span className="kpi-value warn">₹58,200</span>
                    <span className="kpi-delta warn">18 members</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">UPI Auto-Pay</span>
                    <span className="kpi-value">68%</span>
                    <span className="kpi-delta positive">+14% QoQ</span>
                  </div>
                </div>
                <div className="invoice-list">
                  {INITIAL_INVOICES.map((inv) => {
                    const isSent = reminded.has(inv.name);
                    return (
                      <div key={inv.id} className={`invoice-row ${inv.paid ? 'paid' : ''}`}>
                        <div>
                          <strong>
                            {inv.id} · {inv.name}
                          </strong>
                          <span>{inv.desc}</span>
                        </div>
                        <div className="invoice-right">
                          <span className="mono-amount">{inv.amount}</span>
                          {inv.paid ? (
                            <span className="status-badge active">Paid</span>
                          ) : (
                            <button
                              type="button"
                              className="mini-btn"
                              disabled={isSent}
                              onClick={() => handleRemind(inv.name)}
                            >
                              {isSent ? 'Sent' : 'Remind'}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="console-panel">
                <div className="attendance-top">
                  <div>
                    <span className="card-label">Floor Occupancy Right Now</span>
                    <div className="occupancy-num">
                      <span>{floorCount}</span> / 95{' '}
                      <span className="mono-accent">
                        {Math.round((floorCount / 95) * 100)}% Optimal
                      </span>
                    </div>
                  </div>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleSimulateScan}>
                    Simulate QR Scan
                  </button>
                </div>
                <div className="occupancy-meter" aria-hidden="true">
                  <div
                    className="occupancy-fill"
                    style={{ width: `${Math.round((floorCount / 95) * 100)}%` }}
                  />
                </div>
                <div className="peak-hours" aria-label="Hourly traffic pattern">
                  {[
                    ['6A', '38%', false],
                    ['7A', '76%', false],
                    ['8A', '58%', false],
                    ['11A', '28%', false],
                    ['3P', '35%', false],
                    ['5P', '74%', false],
                    ['6P', '96%', true],
                    ['7P', '90%', true],
                    ['8P', '62%', false],
                    ['9P', '32%', false],
                  ].map(([lbl, pct, peak]) => (
                    <div key={lbl} className={`hour-bar ${peak ? 'peak' : ''}`} style={{ '--p': pct }}>
                      <span>{lbl}</span>
                    </div>
                  ))}
                </div>
                <ul className="feed-list compact">
                  {attendanceFeed.map((item, idx) => (
                    <li key={`${item.name}-${idx}`}>
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.sub}</span>
                      </div>
                      <span className="feed-time">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
