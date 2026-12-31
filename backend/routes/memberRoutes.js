const express = require('express');
const {
  getMembers,
  createMember,
  updateMember,
  recordCheckIn,
  deleteMember,
} = require('../controllers/memberController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { requireDB } = require('../middleware/dbMiddleware');

const router = express.Router();

router.use(requireDB, protect, adminOnly);

router.route('/').get(getMembers).post(createMember);
router.route('/:id').patch(updateMember).delete(deleteMember);
router.post('/:id/checkin', recordCheckIn);

module.exports = router;
