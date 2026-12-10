import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import api, { paymentAPI } from '../../services/api';
import {
  FiCheck, FiZap, FiStar, FiShield, FiArrowRight, FiCreditCard, FiSmartphone, FiX,
} from 'react-icons/fi';

const FREE_FEATURES = [
  '5 CV analyses / month',
  '10 job matches / month',
  '3 skill gap reports / month',
  '5 AI chat messages / day',
  '2 interview sessions / month',
  'Basic career roadmap',
];

const PRO_FEATURES = [
  'Unlimited CV analyses',
  'Unlimited job matches',
  'Unlimited skill gap reports',
  'Unlimited AI chat messages',
  'Unlimited interview practice',
  'Advanced career roadmap',
  'Priority AI processing',
  'Export reports as PDF',
  'Email support',
  'Early access to new features',
];

export default function Pricing() {
  const [billing, setBilling] = useState('monthly');
  const [gateway, setGateway] = useState('stripe');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cancelModal, setCancelModal] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [plansData, setPlansData] = useState(null);
  const { user, fetchUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    paymentAPI.getPlans()
      .then((res) => {
        if (res.data?.success && res.data?.plans) {
          setPlansData(res.data.plans);
        }
      })
      .catch((err) => console.error('Failed to fetch pricing plans:', err));
  }, []);

  // Check if user has active pro subscription
  const isPro = user?.plan === 'pro' && (!user?.planExpiresAt || new Date(user.planExpiresAt) > new Date());

  const currentPlanObj = billing === 'yearly' ? plansData?.pro_yearly : plansData?.pro_monthly;
  const priceUsd = currentPlanObj?.price?.usd ?? (billing === 'yearly' ? 79.99 : 9.99);
  const priceNpr = currentPlanObj?.price?.npr ?? (billing === 'yearly' ? 10600 : 1300);
  const perMonth = billing === 'yearly' ? (priceUsd / 12).toFixed(2) : priceUsd.toFixed(2);


  const handleUpgrade = async () => {
    if (!user) return navigate('/login');
    if (isPro) return;
    setError('');
    setLoading(true);

    try {
      if (gateway === 'stripe') {
        const res = await api.post('/payment/stripe/create-checkout-session', { billingCycle: billing });
        window.location.href = res.data.url;
      } else {
        const res = await api.post('/payment/esewa/initiate', { billingCycle: billing });
        const { formAction, fields } = res.data;

        const form = document.createElement('form');
        form.method = 'POST';
        form.action = formAction;
        Object.entries(fields).forEach(([k, v]) => {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = k;
          input.value = v;
          form.appendChild(input);
        });
        document.body.appendChild(form);
        form.submit();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    setCancelling(true);
    try {
      const res = await api.post('/payment/cancel');
      if (res.data.success) {
        toast.success('Membership cancelled successfully');
        setCancelModal(false);
        await fetchUser();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel membership');
    } finally {
      setCancelling(false);
    }
  };

  const handleCloseModal = () => {
    if (cancelling) return;
    setCancelModal(false);
  };

  return (
    <div>
      {cancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold text-slate-900">Cancel membership?</h2>
            <p className="mt-2 text-sm text-slate-600">
              You will lose access to Pro features immediately. You can resubscribe at any time.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={handleCloseModal}
                disabled={cancelling}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                Keep my membership
              </button>
              <button
                onClick={handleCancel}
                disabled={cancelling}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-60"
              >
                {cancelling ? 'Cancelling…' : 'Yes, cancel'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="pricing-page min-h-screen px-4 py-14 sm:px-8 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-800">
            <FiStar className="h-3.5 w-3.5" /> Simple pricing
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Upgrade when you are ready
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Free plan for exploration. Pro plan for unlimited access.
          </p>
        </header>

        {error && (
          <div className="mx-auto mt-6 max-w-md rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
            {error}
          </div>
        )}

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {/* Free Plan Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Free</h2>
            <div className="mt-4">
              <span className="text-4xl font-bold text-slate-950">$0</span>
              <span className="ml-2 text-sm text-slate-500">forever</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Perfect for getting started and exploring career tools.
            </p>
            <ul className="mt-6 space-y-3">
              {FREE_FEATURES.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <FiCheck className="mt-1 h-4 w-4 text-blue-700" />
                  <span className="text-sm text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <span className="inline-flex w-full items-center justify-center rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-700">
                Your current plan
              </span>
            </div>
          </div>

          {/* Pro Plan Card */}
          <div className="rounded-2xl border border-blue-200 bg-white p-8 shadow-md">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Pro</h2>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                Popular
              </span>
            </div>
            <div className="mt-4">
              <span className="text-4xl font-bold text-blue-700">${priceUsd}</span>
              <span className="ml-2 text-sm text-slate-500">{billing === 'monthly' ? 'per month' : 'per year'}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {billing === 'yearly' ? `Save ${(priceUsd - perMonth * 12).toFixed(2)} annually` : 'Cancel anytime'}
            </p>
            <ul className="mt-6 space-y-3">
              {PRO_FEATURES.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <FiCheck className="mt-1 h-4 w-4 text-blue-700" />
                  <span className="text-sm text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-4">
              {/* Billing cycle toggle */}
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-1">
                <button
                  onClick={() => setBilling('monthly')}
                  className={`rounded-lg py-2 text-sm font-medium transition-all ${
                    billing === 'monthly'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBilling('yearly')}
                  className={`rounded-lg py-2 text-sm font-medium transition-all ${
                    billing === 'yearly'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Yearly (Save 33%)
                </button>
              </div>

              {/* Payment gateway selection */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setGateway('stripe')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                    gateway === 'stripe'
                      ? 'bg-blue-50 border-blue-300 text-blue-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <FiCreditCard className="w-4 h-4" />
                  Stripe
                </button>
                <button
                  onClick={() => setGateway('esewa')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                    gateway === 'esewa'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <FiSmartphone className="w-4 h-4" />
                  eSewa
                </button>
              </div>
              {gateway === 'esewa' && (
                <p className="mt-1.5 text-xs text-emerald-800">
                  NPR {priceNpr.toLocaleString()} will be charged via eSewa
                </p>
              )}

              {!isPro && (
                <button
                  onClick={handleUpgrade}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Processing…
                    </>
                  ) : (
                    <>
                      Upgrade to Pro <FiArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>

            {isPro && (
              <div className="mt-4">
                <button
                  onClick={() => setCancelModal(true)}
                  className="inline-flex items-center gap-1.5 text-sm text-rose-600 hover:text-rose-700"
                >
                  <FiX className="w-4 h-4" /> Cancel Pro Membership
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <FiShield className="w-4 h-4 text-emerald-500" />
            Secure payments via Stripe & eSewa
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-100" />
          <div className="flex items-center gap-2">
            <FiZap className="w-4 h-4 text-blue-700" />
            Instant activation after payment
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-100" />
          <div className="flex items-center gap-2">
            <FiCheck className="w-4 h-4 text-teal-700" />
            Cancel anytime
          </div>
        </div>
      </div>
    </div>
  );
}
