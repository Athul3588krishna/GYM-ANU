const express = require('express');
const {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
} = require('../controllers/inquiryController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { requireDB } = require('../middleware/dbMiddleware');

const router = express.Router();

// Public free-trial / inquiry submission from landing page
router.post('/', requireDB, createInquiry);

// Admin-only inquiry management
router.get('/', requireDB, protect, adminOnly, getInquiries);
router.patch('/:id', requireDB, protect, adminOnly, updateInquiryStatus);

module.exports = router;
