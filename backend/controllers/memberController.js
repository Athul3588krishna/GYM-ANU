const Member = require('../models/Member');

const PLAN_FEES = {
  Starter: 1299,
  'Pro Performance': 2499,
  'Elite Coaching': 4499,
};

async function getMembers(req, res) {
  const { status, search } = req.query;
  const filter = {};

  if (status && ['Active', 'Expiring', 'Frozen'].includes(status)) {
    filter.status = status;
  }

  if (search && String(search).trim()) {
    const safe = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(safe, 'i');
    filter.$or = [{ name: regex }, { email: regex }, { plan: regex }];
  }

  const members = await Member.find(filter).sort({ createdAt: -1 });
  return res.json({ count: members.length, members });
}

async function createMember(req, res) {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const phone = String(req.body?.phone || '').trim();
  const plan = PLAN_FEES[req.body?.plan] ? req.body.plan : 'Pro Performance';
  const batch = ['Morning', 'Midday', 'Evening'].includes(req.body?.batch) ? req.body.batch : 'Morning';
  const status = ['Active', 'Expiring', 'Frozen'].includes(req.body?.status) ? req.body.status : 'Active';

  if (!name || !email) {
    return res.status(400).json({ error: 'Member name and email are required.' });
  }

  const existing = await Member.findOne({ email });
  if (existing) {
    return res.status(409).json({ error: 'A member with this email already exists.' });
  }

  const member = await Member.create({
    name,
    email,
    phone,
    plan,
    batch,
    status,
    monthlyFee: PLAN_FEES[plan],
  });

  return res.status(201).json({ member });
}

async function updateMember(req, res) {
  const { id } = req.params;
  const allowed = {};

  if (typeof req.body?.name === 'string' && req.body.name.trim()) allowed.name = req.body.name.trim();
  if (typeof req.body?.phone === 'string') allowed.phone = req.body.phone.trim();
  if (PLAN_FEES[req.body?.plan]) {
    allowed.plan = req.body.plan;
    allowed.monthlyFee = PLAN_FEES[req.body.plan];
  }
  if (['Morning', 'Midday', 'Evening'].includes(req.body?.batch)) allowed.batch = req.body.batch;
  if (['Active', 'Expiring', 'Frozen'].includes(req.body?.status)) allowed.status = req.body.status;

  const member = await Member.findByIdAndUpdate(id, allowed, { new: true, runValidators: true });
  if (!member) {
    return res.status(404).json({ error: 'Member not found.' });
  }

  return res.json({ member });
}

async function recordCheckIn(req, res) {
  const { id } = req.params;
  const member = await Member.findByIdAndUpdate(
    id,
    { $inc: { checkInsCount: 1 }, $set: { lastCheckIn: new Date() } },
    { new: true }
  );
  if (!member) {
    return res.status(404).json({ error: 'Member not found.' });
  }
  return res.json({ member });
}

async function deleteMember(req, res) {
  const { id } = req.params;
  const member = await Member.findByIdAndDelete(id);
  if (!member) {
    return res.status(404).json({ error: 'Member not found.' });
  }
  return res.json({ message: 'Member removed.', id });
}

module.exports = { getMembers, createMember, updateMember, recordCheckIn, deleteMember };
