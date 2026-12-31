const Inquiry = require('../models/Inquiry');

async function createInquiry(req, res) {
  const { name, phone, email, contact, plan, batch, source } = req.body || {};
  const primaryContact = String(contact || phone || email || '').trim();

  if (!primaryContact) {
    return res.status(400).json({ error: 'Phone number or email is required.' });
  }

  const inquiry = await Inquiry.create({
    name: String(name || 'Guest').trim(),
    phone: String(phone || '').trim(),
    email: String(email || '').trim().toLowerCase(),
    contact: primaryContact,
    plan: String(plan || '7-Day Free Pass').trim(),
    batch: String(batch || 'Flexible').trim(),
    source: String(source || 'landing-page').trim(),
  });

  return res.status(201).json({
    message: 'Inquiry received successfully.',
    inquiry,
  });
}

async function getInquiries(req, res) {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(100);
  return res.json({ count: inquiries.length, inquiries });
}

async function updateInquiryStatus(req, res) {
  const { id } = req.params;
  const status = String(req.body?.status || '');
  if (!['New', 'Contacted', 'Converted'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }

  const inquiry = await Inquiry.findByIdAndUpdate(id, { status }, { new: true });
  if (!inquiry) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  return res.json({ inquiry });
}

module.exports = { createInquiry, getInquiries, updateInquiryStatus };
