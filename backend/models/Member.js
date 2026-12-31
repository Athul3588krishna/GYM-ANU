const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Member name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    plan: {
      type: String,
      enum: ['Starter', 'Pro Performance', 'Elite Coaching'],
      default: 'Pro Performance',
    },
    batch: {
      type: String,
      enum: ['Morning', 'Midday', 'Evening'],
      default: 'Morning',
    },
    status: {
      type: String,
      enum: ['Active', 'Expiring', 'Frozen'],
      default: 'Active',
    },
    monthlyFee: {
      type: Number,
      default: 2499,
      min: 0,
    },
    renewalDate: {
      type: Date,
      default: () => {
        const d = new Date();
        d.setMonth(d.getMonth() + 1);
        return d;
      },
    },
    checkInsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastCheckIn: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Member', memberSchema);
