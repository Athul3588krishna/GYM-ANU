const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { getJwtSecret, getEnvAdminUser } = require('../middleware/authMiddleware');

const PLAN_OPTIONS = new Set(['Starter', 'Pro Performance', 'Elite Coaching']);
const BATCH_OPTIONS = new Set(['Morning', 'Midday', 'Evening']);

function signToken(id, role) {
  return jwt.sign({ id, role }, getJwtSecret(), { expiresIn: '7d' });
}

function safeEqual(a, b) {
  const hashA = crypto.createHash('sha256').update(String(a)).digest();
  const hashB = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    plan: user.plan,
    phone: user.phone,
    batch: user.batch,
    createdAt: user.createdAt,
  };
}

async function register(req, res) {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const phone = String(req.body?.phone || '').trim();
  const plan = PLAN_OPTIONS.has(req.body?.plan) ? req.body.plan : 'Starter';
  const batch = BATCH_OPTIONS.has(req.body?.batch) ? req.body.batch : 'Evening';

  if (!name || !email || password.length < 6) {
    return res.status(400).json({
      error: 'Name, valid email, and password (min 6 characters) are required.',
    });
  }

  const envAdmin = getEnvAdminUser();
  if (envAdmin && safeEqual(email, envAdmin.email)) {
    return res.status(409).json({ error: 'This email is reserved for admin.' });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  // Public registration always assigns 'member' role
  const user = await User.create({
    name,
    email,
    password,
    phone,
    plan,
    batch,
    role: 'member',
  });

  const token = signToken(user._id, user.role);
  return res.status(201).json({
    token,
    user: sanitizeUser(user),
  });
}

async function login(req, res) {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  // 1. Check admin credentials from backend/.env
  const envAdmin = getEnvAdminUser();
  const envPassword = String(process.env.ADMIN_PASSWORD || '');
  if (envAdmin && safeEqual(email, envAdmin.email)) {
    if (!safeEqual(password, envPassword)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const token = signToken(envAdmin._id, envAdmin.role);
    return res.json({
      token,
      user: sanitizeUser(envAdmin),
    });
  }

  // 2. Otherwise authenticate member accounts against MongoDB
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: 'MongoDB is not connected. Start MongoDB or update MONGO_URI in backend/.env.',
    });
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = signToken(user._id, user.role);
  return res.json({
    token,
    user: sanitizeUser(user),
  });
}

async function getMe(req, res) {
  return res.json({ user: sanitizeUser(req.user) });
}

module.exports = { register, login, getMe };
