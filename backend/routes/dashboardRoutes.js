const express = require('express');
const { getDashboardStats } = require('../controllers/dashboardController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { requireDB } = require('../middleware/dbMiddleware');

const router = express.Router();

router.get('/stats', requireDB, protect, adminOnly, getDashboardStats);

module.exports = router;
