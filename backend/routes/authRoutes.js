const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { requireDB } = require('../middleware/dbMiddleware');

const router = express.Router();

router.post('/register', requireDB, register);
router.post('/login', login);
router.get('/me', protect, getMe);

module.exports = router;
