const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getPlans,
  getStatus,
  stripeCreateSession,
  stripeWebhook,
  stripeVerify,
  esewaInitiate,
  esewaVerify,
  cancel,
} = require('../controllers/paymentController');

// Public — no auth needed
router.get('/plans', getPlans);

// Stripe webhook — raw body, no auth
router.post(
  '/stripe/webhook',
  express.raw({ type: 'application/json' }),
  stripeWebhook
);

// Authenticated routes
router.use(auth);

router.get('/status', getStatus);

// Stripe
router.post('/stripe/create-checkout-session', stripeCreateSession);
router.post('/stripe/verify', stripeVerify);

// Cancel Pro membership (Stripe + eSewa)
router.post('/cancel', cancel);

// eSewa
router.post('/esewa/initiate', esewaInitiate);
router.post('/esewa/verify', esewaVerify);

module.exports = router;
