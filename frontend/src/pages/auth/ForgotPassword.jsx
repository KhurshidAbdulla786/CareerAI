import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Mail, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const [devUrl, setDevUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');
    setDevUrl('');

    try {
      const res = await api.post('/auth/forgot-password', { email });
      if (res.data?.devResetUrl) {
        setDevUrl(res.data.devResetUrl);
      }
      setStatus('success');
    } catch (err) {
      console.error('Forgot password error:', err);
      setStatus('error');
      setErrorMessage(err.response?.data?.message || 'Failed to send reset link. Please try again.');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9fc] p-4">

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative w-full max-w-md"
      >
        {/* Brand */}
        <Link to="/" className="flex items-center justify-center mb-8 gap-2">
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            CareerAI
          </span>
        </Link>

        {/* Card */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">

          <div className="relative z-10">
            <h2 className="mb-1 text-center text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Forgot Password</h2>
            <p className="text-slate-600 mb-8 text-sm text-center">
              We'll send you a link to reset your password.
            </p>

            {status === 'success' ? (
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-500/20 mb-4">
                  <CheckCircle2 className="h-6 w-6 text-green-700" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">Check your email</h3>
                <p className="mt-2 text-sm text-slate-600">
                  We've sent a password reset link to <span className="font-medium text-slate-900">{email}</span>.
                </p>
                {devUrl && (
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-left">
                    <p className="text-xs font-semibold text-amber-800 mb-1">Development Mode — SMTP not configured:</p>
                    <a href={devUrl} className="text-xs text-blue-600 underline break-all" target="_blank" rel="noreferrer">
                      Click here to reset password directly
                    </a>
                  </div>
                )}
                <div className="mt-6">
                  <Link
                    to="/login"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
                  >
                    Return to sign in
                  </Link>
                </div>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                {status === 'error' && (
                  <div className="flex items-center rounded-xl border border-rose-200 bg-rose-50 p-4">
                    <AlertCircle className="h-5 w-5 text-red-700 mr-3 shrink-0" />
                    <p className="text-sm text-red-700">{errorMessage}</p>
                  </div>
                )}

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                    Email address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600 transition-all text-sm"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send reset link <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Footer link */}
                <p className="mt-6 text-center text-slate-500 text-sm border-t border-slate-200 pt-5">
                  Remember your password?{' '}
                  <Link to="/login" className="text-blue-700 hover:text-blue-800 font-semibold transition-colors">
                    Sign in here
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
