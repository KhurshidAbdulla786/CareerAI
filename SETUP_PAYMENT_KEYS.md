# 🔑 Payment Gateway Setup Guide

## 📋 Current Status

### ✅ **eSewa - Ready to Use**
eSewa is already configured with test credentials and works immediately.
- Test Merchant ID: `EPAYTEST`
- No additional setup needed for testing

### ⚠️ **Stripe - Requires Your API Keys**
You need to add your Stripe API keys to use Stripe payments.

---

## 🎯 How to Set Up Stripe (5 minutes)

### **Step 1: Get Your Stripe API Keys**

1. **Sign up or login to Stripe:**
   - Visit: https://dashboard.stripe.com/register
   - Create a free account (no credit card required for test mode)

2. **Get your Secret Key:**
   - Go to: https://dashboard.stripe.com/test/apikeys
   - Copy the **Secret key** (starts with `sk_test_...`)
   - ⚠️ Never share this key publicly!

3. **Get your Webhook Secret (Optional for now):**
   - Go to: https://dashboard.stripe.com/test/webhooks
   - Click "Add endpoint"
   - URL: `http://localhost:5001/api/payment/stripe/webhook`
   - Select event: `checkout.session.completed`
   - Copy the **Signing secret** (starts with `whsec_...`)

---

### **Step 2: Create Stripe Products & Prices**

1. **Go to Products:**
   - Visit: https://dashboard.stripe.com/test/products
   - Click "Add product"

2. **Create Monthly Plan:**
   - Name: `CareerAI Pro - Monthly`
   - Price: `$9.99 USD`
   - Billing: `Recurring` → `Monthly`
   - Click "Save product"
   - Copy the **Price ID** (starts with `price_...`)

3. **Create Yearly Plan:**
   - Click "Add product" again
   - Name: `CareerAI Pro - Yearly`
   - Price: `$79.99 USD`
   - Billing: `Recurring` → `Yearly`
   - Click "Save product"
   - Copy the **Price ID** (starts with `price_...`)

---

### **Step 3: Update Backend Configuration**

Edit: `/Users/khurshid_abdulla/Desktop/CareerAI/backend/.env`

```bash
# Replace these with your actual Stripe keys:

STRIPE_SECRET_KEY=sk_test_YOUR_ACTUAL_SECRET_KEY_HERE
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET_HERE
STRIPE_PRICE_ID_MONTHLY=price_YOUR_MONTHLY_PRICE_ID_HERE
STRIPE_PRICE_ID_YEARLY=price_YOUR_YEARLY_PRICE_ID_HERE
```

---

### **Step 4: Restart Backend Server**

```bash
cd /Users/khurshid_abdulla/Desktop/CareerAI/backend
# Kill existing server
lsof -ti:5001 | xargs kill
# Start fresh
node server.js
```

---

## 🧪 Testing Payments

### **Test Stripe Payments:**

Use these test card numbers:
- **Success:** `4242 4242 4242 4242`
- **Decline:** `4000 0000 0000 0002`
- **3D Secure:** `4000 0025 0000 3155`
- Expiry: Any future date (e.g., `12/34`)
- CVC: Any 3 digits (e.g., `123`)
- ZIP: Any 5 digits (e.g., `12345`)

### **Test eSewa Payments:**

eSewa is already configured for test mode:
- Test credentials work automatically
- Use the eSewa test environment

---

## 🚀 Quick Start (If You Don't Want Stripe Now)

**Option 1: Disable Stripe Temporarily**

If you only want to use eSewa for now, the system will gracefully handle missing Stripe keys. Users will see an error if they try to use Stripe, but eSewa will work perfectly.

**Option 2: Use Mock Stripe (Development Only)**

Keep the placeholder keys - the system will fail gracefully and you can test the UI flow.

---

## 📞 Support

### **Stripe Issues:**
- Documentation: https://stripe.com/docs
- Test Mode: Always use test keys (sk_test_..., whsec_...)
- Support: https://support.stripe.com

### **eSewa Issues:**
- Documentation: https://developer.esewa.com.np
- Test Environment: Already configured
- Support: support@esewa.com.np

---

## ✅ Verification Checklist

After setting up, verify:
- [ ] Backend `.env` has valid Stripe keys
- [ ] Backend server restarted successfully
- [ ] Can access: http://localhost:5001/api/payment/plans
- [ ] Frontend loads pricing page correctly
- [ ] Can initiate checkout (Stripe or eSewa)

---

## 🔒 Security Notes

- ✅ Never commit `.env` files to git
- ✅ Use test keys (`sk_test_...`) for development
- ✅ Keep secret keys private
- ✅ Use environment variables for production
- ✅ Enable webhook signature verification

---

**Need help?** All payment routes are working - you just need to add your Stripe API keys!
