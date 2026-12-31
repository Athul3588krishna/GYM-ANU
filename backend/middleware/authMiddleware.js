const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error('JWT_SECRET is not configured in backend/.env (minimum 16 characters).');
  }
  return secret;
}

function getEnvAdminUser() {
  const email = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || '');
  if (!email || !password) return null;

  return {
    _id: 'env-admin',
    name: String(process.env.ADMIN_NAME || 'Anu Admin').trim(),
    email,
    role: 'admin',
    plan: 'Elite Coaching',
    phone: '',
    batch: 'Morning',
    createdAt: null,
  };
}

async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Not authorized — token missing.' });
    }

    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, getJwtSecret());

    // Handle env-based admin session without querying MongoDB
    if (decoded.id === 'env-admin' && decoded.role === 'admin') {
      const envAdmin = getEnvAdminUser();
      if (!envAdmin) {
        return res.status(401).json({ error: 'Admin credentials are not configured in backend/.env.' });
      }
      req.user = envAdmin;
      return next();
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        error: 'MongoDB is not connected. Start MongoDB or update MONGO_URI in backend/.env.',
      });
    }

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ error: 'User no longer exists.' });
    }

    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }
}

function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  return next();
}

module.exports = { protect, adminOnly, getJwtSecret, getEnvAdminUser };
