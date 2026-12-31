const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      default: 'Guest',
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    contact: {
      type: String,
      required: [true, 'Phone number or email is required'],
      trim: true,
    },
    plan: {
      type: String,
      trim: true,
      default: '7-Day Free Pass',
    },
    batch: {
      type: String,
      trim: true,
      default: 'Flexible',
    },
    source: {
      type: String,
      trim: true,
      default: 'landing-page',
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Converted'],
      default: 'New',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inquiry', inquirySchema);
