const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const User = require('./models/User');
const Member = require('./models/Member');
const Inquiry = require('./models/Inquiry');

const SEED_MEMBERS = [
  { name: 'Arjun Nair', email: 'arjun@anufit.club', phone: '+91 98470 11001', plan: 'Pro Performance', batch: 'Morning', status: 'Active', monthlyFee: 2499, checkInsCount: 42 },
  { name: 'Sneha Menon', email: 'sneha@anufit.club', phone: '+91 98470 11002', plan: 'Elite Coaching', batch: 'Evening', status: 'Expiring', monthlyFee: 4499, checkInsCount: 58 },
  { name: 'Rahul Krishnan', email: 'rahul@anufit.club', phone: '+91 98470 11003', plan: 'Pro Performance', batch: 'Evening', status: 'Expiring', monthlyFee: 2499, checkInsCount: 29 },
  { name: 'Divya Thomas', email: 'divya@anufit.club', phone: '+91 98470 11004', plan: 'Starter', batch: 'Midday', status: 'Active', monthlyFee: 1299, checkInsCount: 19 },
  { name: 'Faisal Ahmed', email: 'faisal@anufit.club', phone: '+91 98470 11005', plan: 'Starter', batch: 'Morning', status: 'Active', monthlyFee: 1299, checkInsCount: 24 },
  { name: 'Meera Pillai', email: 'meera@anufit.club', phone: '+91 98470 11006', plan: 'Elite Coaching', batch: 'Evening', status: 'Expiring', monthlyFee: 4499, checkInsCount: 64 },
  { name: 'Roshan Mathew', email: 'roshan@anufit.club', phone: '+91 98470 11007', plan: 'Pro Performance', batch: 'Morning', status: 'Frozen', monthlyFee: 2499, checkInsCount: 15 },
];

async function seed() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gym_anu';
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const adminName = process.env.ADMIN_NAME || 'Anu Admin';

  if (!adminEmail || adminPassword.length < 8) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 chars) in backend/.env before running seed.');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB for seeding...');

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
      plan: 'Elite Coaching',
      batch: 'Morning',
    });
    console.log(`Created admin user: ${admin.email}`);
  } else {
    console.log(`Admin user already exists: ${admin.email}`);
  }

  for (const data of SEED_MEMBERS) {
    const exists = await Member.findOne({ email: data.email });
    if (!exists) {
      await Member.create({
        ...data,
        lastCheckIn: new Date(Date.now() - Math.floor(Math.random() * 6) * 3600 * 1000),
      });
    }
  }
  console.log(`Seeded members check complete (total: ${await Member.countDocuments()}).`);

  if ((await Inquiry.countDocuments()) === 0) {
    await Inquiry.create([
      { name: 'Karthik Varma', phone: '+91 98470 22011', email: 'karthik@example.com', contact: '+91 98470 22011', plan: 'Pro Performance', batch: 'Evening (5–9 PM)', source: 'modal', status: 'New' },
      { name: 'Lakshmi Suresh', phone: '+91 98470 22012', email: 'lakshmi@example.com', contact: 'lakshmi@example.com', plan: '7-Day Free Pass', batch: 'Flexible', source: 'cta-banner', status: 'Contacted' },
    ]);
    console.log('Seeded initial inquiries.');
  }

  await mongoose.disconnect();
  console.log('Seed finished cleanly.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
