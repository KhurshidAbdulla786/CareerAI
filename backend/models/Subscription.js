const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    plan: {
      type: String,
      enum: ['pro'],
      default: 'pro',
    },
    gateway: {
      type: String,
      enum: ['stripe', 'esewa'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'cancelled', 'expired', 'failed'],
      default: 'pending',
    },
    // Stripe fields
    stripeSessionId: { type: String },
    stripePaymentIntentId: { type: String },
    stripeSubscriptionId: { type: String },
    // eSewa fields
    esewaTransactionId: { type: String },
    esewaRefId: { type: String },
    // Billing details
    amount: { type: Number, required: true },         // in smallest unit (cents / paisa)
    currency: { type: String, default: 'usd' },
    billingCycle: {
      type: String,
      enum: ['monthly', 'yearly'],
      default: 'monthly',
    },
    startDate: { type: Date },
    endDate: { type: Date },
    metadata: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Subscription', subscriptionSchema);
