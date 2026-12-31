const Member = require('../models/Member');
const Inquiry = require('../models/Inquiry');

async function getDashboardStats(req, res) {
  const [totalMembers, activeMembers, expiringMembers, frozenMembers, newInquiries, feeAgg] =
    await Promise.all([
      Member.countDocuments(),
      Member.countDocuments({ status: 'Active' }),
      Member.countDocuments({ status: 'Expiring' }),
      Member.countDocuments({ status: 'Frozen' }),
      Inquiry.countDocuments({ status: 'New' }),
      Member.aggregate([
        { $match: { status: { $ne: 'Frozen' } } },
        { $group: { _id: null, total: { $sum: '$monthlyFee' } } },
      ]),
    ]);

  const recentCheckIns = await Member.find({ lastCheckIn: { $ne: null } })
    .sort({ lastCheckIn: -1 })
    .limit(5)
    .select('name plan batch lastCheckIn checkInsCount');

  return res.json({
    stats: {
      totalMembers,
      activeMembers,
      expiringMembers,
      frozenMembers,
      newInquiries,
      monthlyRevenue: feeAgg[0]?.total || 0,
    },
    recentCheckIns,
  });
}

module.exports = { getDashboardStats };
