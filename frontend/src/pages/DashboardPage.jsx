import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from '../components/Navbar';

const INITIAL_NEW_MEMBER = {
  name: '',
  email: '',
  phone: '',
  plan: 'Pro Performance',
  batch: 'Morning',
  status: 'Active',
};

export default function DashboardPage({ showToast }) {
  const { user, loading, logout } = useAuth();
  const [tab, setTab] = useState('members');
  const [stats, setStats] = useState(null);
  const [members, setMembers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [newMember, setNewMember] = useState(INITIAL_NEW_MEMBER);
  const [fetching, setFetching] = useState(false);

  const loadAdminData = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setFetching(true);
    try {
      const qs = new URLSearchParams();
      if (statusFilter !== 'all') qs.set('status', statusFilter);
      if (search.trim()) qs.set('search', search.trim());
      const [statsRes, membersRes, inqRes] = await Promise.all([
        apiRequest('/api/dashboard/stats'),
        apiRequest(`/api/members${qs.toString() ? `?${qs.toString()}` : ''}`),
        apiRequest('/api/inquiries'),
      ]);
      setStats(statsRes.stats);
      setMembers(membersRes.members);
      setInquiries(inqRes.inquiries);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setFetching(false);
    }
  }, [user, statusFilter, search, showToast]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  if (loading) {
    return (
      <div className="dash-center">
        <p className="mono-muted">Loading session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  async function handleAddMember(e) {
    e.preventDefault();
    try {
      await apiRequest('/api/members', { method: 'POST', body: newMember });
      setNewMember(INITIAL_NEW_MEMBER);
      showToast('Member added to MongoDB.');
      loadAdminData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function handleCheckIn(id, name) {
    try {
      await apiRequest(`/api/members/${id}/checkin`, { method: 'POST' });
      showToast(`QR check-in logged for ${name}.`);
      loadAdminData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function handleStatusChange(id, nextStatus) {
    try {
      await apiRequest(`/api/members/${id}`, { method: 'PATCH', body: { status: nextStatus } });
      showToast(`Member status updated to ${nextStatus}.`);
      loadAdminData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function handleDeleteMember(id, name) {
    try {
      await apiRequest(`/api/members/${id}`, { method: 'DELETE' });
      showToast(`${name} removed.`);
      loadAdminData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function handleInquiryStatus(id, status) {
    try {
      await apiRequest(`/api/inquiries/${id}`, { method: 'PATCH', body: { status } });
      showToast(`Inquiry marked as ${status}.`);
      loadAdminData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  return (
    <div className="dash-shell">
      <header className="dash-header">
        <div className="container dash-header-inner">
          <Link to="/" className="brand" aria-label="Back to ANUFIT home">
            <BrandLogo size={26} />
            <span className="brand-text">
              <span className="brand-name">ANUFIT</span>
              <span className="brand-sub">{user.role === 'admin' ? 'ADMIN OS' : 'MEMBER PORTAL'}</span>
            </span>
          </Link>

          <div className="dash-user-actions">
            <span className="dash-user-pill">
              <span className="pulse-dot small" />
              {user.name} · {user.role}
            </span>
            <Link to="/" className="btn btn-outline btn-sm">
              Landing Page
            </Link>
            <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container dash-main">
        {user.role !== 'admin' ? (
          <div className="dash-card">
            <p className="section-kicker">MEMBER ACCOUNT</p>
            <h1 className="dash-title">
              WELCOME, <span className="accent">{user.name}</span>
            </h1>
            <p className="dash-sub">Your profile is synced live from MongoDB via JWT authentication.</p>
            <div className="kpi-row three" style={{ marginTop: '24px' }}>
              <div className="kpi-card">
                <span className="kpi-label">Active Plan</span>
                <span className="kpi-value">{user.plan}</span>
                <span className="kpi-delta positive">Active</span>
              </div>
              <div className="kpi-card">
                <span className="kpi-label">Preferred Batch</span>
                <span className="kpi-value">{user.batch}</span>
                <span className="kpi-delta">QR access enabled</span>
              </div>
              <div className="kpi-card">
                <span className="kpi-label">Account Email</span>
                <span className="kpi-value" style={{ fontSize: '0.96rem', wordBreak: 'break-all' }}>
                  {user.email}
                </span>
                <span className="kpi-delta">Role: Member</span>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="dash-top">
              <div>
                <p className="section-kicker">MERN LIVE WORKSPACE</p>
                <h1 className="dash-title">
                  GYM-ANU <span className="accent">DASHBOARD</span>
                </h1>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={loadAdminData} disabled={fetching}>
                {fetching ? 'Refreshing...' : 'Refresh Data'}
              </button>
            </div>

            <div className="kpi-row dash-kpis">
              <div className="kpi-card">
                <span className="kpi-label">Total Members</span>
                <span className="kpi-value">{stats?.totalMembers ?? '—'}</span>
                <span className="kpi-delta positive">{stats?.activeMembers ?? 0} Active</span>
              </div>
              <div className="kpi-card">
                <span className="kpi-label">Est. Monthly Revenue</span>
                <span className="kpi-value">
                  ₹{((stats?.monthlyRevenue || 0) / 1).toLocaleString('en-IN')}
                </span>
                <span className="kpi-delta">Excludes frozen plans</span>
              </div>
              <div className="kpi-card">
                <span className="kpi-label">Expiring Plans</span>
                <span className="kpi-value warn">{stats?.expiringMembers ?? '—'}</span>
                <span className="kpi-delta warn">Follow up soon</span>
              </div>
              <div className="kpi-card">
                <span className="kpi-label">New Trial Inquiries</span>
                <span className="kpi-value">{stats?.newInquiries ?? '—'}</span>
                <span className="kpi-delta positive">From landing page</span>
              </div>
            </div>

            <div className="dash-tabs" role="tablist">
              <button
                type="button"
                className={`console-tab ${tab === 'members' ? 'active' : ''}`}
                onClick={() => setTab('members')}
              >
                Members ({members.length})
              </button>
              <button
                type="button"
                className={`console-tab ${tab === 'inquiries' ? 'active' : ''}`}
                onClick={() => setTab('inquiries')}
              >
                Trial Inquiries ({inquiries.length})
              </button>
            </div>

            {tab === 'members' && (
              <div className="dash-grid">
                <div className="dash-card">
                  <div className="member-toolbar">
                    <input
                      type="search"
                      className="console-search"
                      placeholder="Search name, email, or plan..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="filter-pills">
                      {['all', 'Active', 'Expiring', 'Frozen'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`filter-pill ${statusFilter === s ? 'active' : ''}`}
                          onClick={() => setStatusFilter(s)}
                        >
                          {s === 'all' ? 'All' : s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="table-wrap">
                    <table className="console-table">
                      <thead>
                        <tr>
                          <th>Member</th>
                          <th>Plan / Batch</th>
                          <th>Check-ins</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {members.length === 0 ? (
                          <tr>
                            <td colSpan={5} style={{ textAlign: 'center', padding: '24px' }}>
                              No members found. Add one using the form or run <code>npm run seed</code>.
                            </td>
                          </tr>
                        ) : (
                          members.map((m) => (
                            <tr key={m._id} style={{ cursor: 'default' }}>
                              <td>
                                <strong>{m.name}</strong>
                                <div className="dash-cell-sub">{m.email}</div>
                              </td>
                              <td>
                                {m.plan}
                                <div className="dash-cell-sub">{m.batch} · ₹{m.monthlyFee}</div>
                              </td>
                              <td>{m.checkInsCount || 0}</td>
                              <td>
                                <select
                                  className="dash-select"
                                  value={m.status}
                                  onChange={(e) => handleStatusChange(m._id, e.target.value)}
                                  aria-label={`Status for ${m.name}`}
                                >
                                  <option value="Active">Active</option>
                                  <option value="Expiring">Expiring</option>
                                  <option value="Frozen">Frozen</option>
                                </select>
                              </td>
                              <td>
                                <div className="dash-row-actions">
                                  <button
                                    type="button"
                                    className="mini-btn"
                                    onClick={() => handleCheckIn(m._id, m.name)}
                                  >
                                    Check-in
                                  </button>
                                  <button
                                    type="button"
                                    className="mini-btn danger"
                                    onClick={() => handleDeleteMember(m._id, m.name)}
                                  >
                                    Delete
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <form className="dash-card modal-form" onSubmit={handleAddMember}>
                  <p className="section-kicker" style={{ marginBottom: '2px' }}>
                    ADD MEMBER
                  </p>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '6px' }}>
                    NEW ENROLLMENT
                  </h2>
                  <div className="field">
                    <label htmlFor="mName">Full Name</label>
                    <input
                      id="mName"
                      required
                      value={newMember.name}
                      onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                      placeholder="e.g. Vishnu Prasad"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="mEmail">Email</label>
                    <input
                      id="mEmail"
                      type="email"
                      required
                      value={newMember.email}
                      onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                      placeholder="vishnu@anufit.club"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="mPhone">Phone</label>
                    <input
                      id="mPhone"
                      value={newMember.phone}
                      onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                      placeholder="+91 98470 00000"
                    />
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="mPlan">Plan</label>
                      <select
                        id="mPlan"
                        value={newMember.plan}
                        onChange={(e) => setNewMember({ ...newMember, plan: e.target.value })}
                      >
                        <option value="Starter">Starter</option>
                        <option value="Pro Performance">Pro Performance</option>
                        <option value="Elite Coaching">Elite Coaching</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="mBatch">Batch</label>
                      <select
                        id="mBatch"
                        value={newMember.batch}
                        onChange={(e) => setNewMember({ ...newMember, batch: e.target.value })}
                      >
                        <option value="Morning">Morning</option>
                        <option value="Midday">Midday</option>
                        <option value="Evening">Evening</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-block">
                    Add Member to MongoDB
                  </button>
                </form>
              </div>
            )}

            {tab === 'inquiries' && (
              <div className="dash-card">
                <div className="table-wrap">
                  <table className="console-table">
                    <thead>
                      <tr>
                        <th>Lead</th>
                        <th>Contact</th>
                        <th>Plan / Batch</th>
                        <th>Source</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '24px' }}>
                            No trial inquiries submitted yet.
                          </td>
                        </tr>
                      ) : (
                        inquiries.map((inq) => (
                          <tr key={inq._id} style={{ cursor: 'default' }}>
                            <td><strong>{inq.name || 'Guest'}</strong></td>
                            <td>
                              {inq.contact}
                              {inq.email && inq.email !== inq.contact && (
                                <div className="dash-cell-sub">{inq.email}</div>
                              )}
                            </td>
                            <td>
                              {inq.plan}
                              <div className="dash-cell-sub">{inq.batch}</div>
                            </td>
                            <td>{inq.source}</td>
                            <td>
                              <select
                                className="dash-select"
                                value={inq.status}
                                onChange={(e) => handleInquiryStatus(inq._id, e.target.value)}
                                aria-label={`Status for ${inq.name || inq.contact}`}
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Converted">Converted</option>
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
