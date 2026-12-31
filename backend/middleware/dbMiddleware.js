const mongoose = require('mongoose');

function requireDB(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: 'MongoDB is not connected. Start MongoDB or update MONGO_URI in backend/.env.',
    });
  }
  return next();
}

module.exports = { requireDB };
