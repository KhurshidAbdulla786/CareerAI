import React, { useState, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getAvatarUrl } from '../../utils/avatar';
import { motion } from 'framer-motion';

import { FiUser, FiZap, FiCheckCircle, FiAlertCircle, FiSave, FiCamera, FiShield, FiUpload, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AnimatedButton from '../../components/ui/AnimatedButton';
import api from '../../services/api';

const Profile = () => {
  const { user, updateProfile, resendVerification } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [careerGoal, setCareerGoal] = useState(user?.careerGoal || '');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const isPro = user?.plan === 'pro' && (!user?.planExpiresAt || new Date(user.planExpiresAt) > new Date());

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({ name, avatar, careerGoal });
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      const res = await resendVerification(user?.email);
      toast.success(res.message || 'Verification email sent!');
    } catch (err) {
      toast.error(err.message || 'Failed to send verification email');
    } finally {
      setResending(false);
    }
  };

  const avatarInputRef = useRef(null);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Please select a valid image (JPG, PNG, GIF, or WebP)');
      return;
    }

    // Validate file size
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image must be less than 10MB');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const res = await api.post('/auth/upload-avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setAvatar(res.data.data.avatar);
      toast.success('Profile picture uploaded successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload profile picture');
    } finally {
      setLoading(false);
      // Clear the file input so the same file can be re-selected
      if (avatarInputRef.current) avatarInputRef.current.value = '';
    }
  };

  const handleRemoveAvatar = async () => {
    setLoading(true);
    try {
      await updateProfile({ avatar: '' });
      setAvatar('');
      toast.success('Profile picture removed');
    } catch (err) {
      toast.error(err.message || 'Failed to remove profile picture');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-5xl py-8 sm:py-12"
    >
      <div className="mb-8 border-b border-slate-200 pb-7 sm:mb-9">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Account settings</p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Your profile
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Keep your details current and make your next career move count.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        {/* Account overview */}
        <section className="flex flex-col items-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm lg:col-span-1" aria-label="Account overview">
          <div className="relative mb-5 mt-2">
            {avatar ? (
              <img
                src={getAvatarUrl(avatar)}
                alt="Profile Avatar"
                className="h-24 w-24 rounded-2xl border border-slate-200 object-cover shadow-sm"
                onError={(e) => { e.target.src = ''; }}
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-3xl font-bold text-blue-700">
                {name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            <div className="absolute -bottom-2 -right-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 p-1 hover:bg-black/80 transition-colors"
                aria-label="Change profile picture"
              >
                <FiCamera className="h-5 w-5 text-teal-800" />
              </button>
            </div>
          </div>

          <h2 className="mb-1 text-xl font-bold text-slate-900">{user?.name}</h2>
          <p className="mb-5 break-all text-sm text-slate-600">{user?.email}</p>

          <div className="w-full space-y-4 border-t border-slate-200 pt-5 text-left">
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-1.5 text-slate-600">
                <FiShield className="h-4 w-4 text-teal-800" /> Email status
              </span>
              {user?.isVerified ? (
                <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold text-xs bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  <FiCheckCircle className="w-3.5 h-3.5" /> Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-800 font-semibold text-xs bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                  <FiAlertCircle className="w-3.5 h-3.5" /> Unverified
                </span>
              )}
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-1.5 text-slate-600">
                <FiZap className="h-4 w-4 text-indigo-800" /> Plan
              </span>
              <span className={`inline-flex items-center gap-1 font-semibold text-xs px-2.5 py-1 rounded-lg border ${
                isPro
                  ? 'text-blue-800 bg-blue-500/20 border-blue-500/30'
                  : 'text-slate-700 bg-slate-100 border-slate-200'
              }`}>
                {isPro ? 'Pro Plan' : 'Free Plan'}
              </span>
            </div>
          </div>

          {!user?.isVerified && (
            <AnimatedButton
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="mt-6 min-h-11 w-full rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {resending ? 'Sending...' : 'Resend verification email'}
            </AnimatedButton>
          )}
        </section>

        {/* Editable profile details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:col-span-2" aria-label="Edit profile details">
          <div className="mb-7 flex items-start gap-3 border-b border-slate-200 pb-5">
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-2.5">
              <FiUser className="h-5 w-5 text-blue-700" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Personal details</h3>
              <p className="mt-1 text-sm text-slate-600">Update the information used across your CareerAI account.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="profile-name" className="mb-2 block text-sm font-medium text-slate-800">Full name</label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="input-field w-full rounded-xl border-slate-200 bg-white/95 px-4 py-3 text-sm placeholder:text-slate-500 focus:border-teal-300/50 focus:ring-teal-300/25"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="profile-email" className="mb-2 block text-sm font-medium text-slate-800">Email address</label>
              <input
                id="profile-email"
                type="email"
                value={user?.email || ''}
                disabled
                className="input-field w-full cursor-not-allowed rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm opacity-60"
              />
              <p className="mt-2 text-xs text-slate-500">Email address cannot be changed directly.</p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-800">Profile Picture</label>
              <div className="flex items-center gap-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  {avatar ? (
                    <img
                      src={getAvatarUrl(avatar)}
                      alt="Profile Avatar"
                      className="h-24 w-24 rounded-2xl border border-slate-200 object-cover shadow-sm"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-3xl font-bold text-blue-700">
                      {name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                  )}
                  <label
                    htmlFor="avatar-upload"
                    className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
                    aria-label="Change profile picture"
                  >
                    <FiUpload className="h-6 w-6 text-white" />
                  </label>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    className="hidden"
                    onChange={handleAvatarUpload}
                    ref={avatarInputRef}
                  />
                </div>
                <div className="flex-1">
                  {avatar && (
                    <button
                      type="button"
                      onClick={handleRemoveAvatar}
                      className="inline-flex items-center gap-1.5 text-sm text-rose-600 hover:text-rose-700"
                    >
                      <FiX className="w-4 h-4" /> Remove photo
                    </button>
                  )}
                  <p className="mt-2 text-xs text-slate-500">
                    JPG, PNG, GIF or WebP. Max 10MB.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="profile-career-goal" className="mb-2 block text-sm font-medium text-slate-800">Career goal</label>
              <textarea
                id="profile-career-goal"
                value={careerGoal}
                onChange={(e) => setCareerGoal(e.target.value)}
                rows={3}
                maxLength={200}
                className="input-field w-full resize-y rounded-xl border-slate-200 bg-white/95 px-4 py-3 text-sm placeholder:text-slate-500 focus:border-teal-300/50 focus:ring-teal-300/25"
                placeholder="e.g. Senior Full Stack Engineer at a top tech company"
              />
              <p className="mt-2 text-right text-xs text-slate-500">{careerGoal.length}/200 characters</p>
            </div>

            <div className="flex justify-end border-t border-slate-200 pt-5">
              <AnimatedButton
                type="submit"
                disabled={loading}
                className="min-h-12 rounded-xl border border-blue-700 bg-blue-700 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:border-blue-800 hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="spinner h-5 w-5" aria-hidden="true"></div>
                    Saving…
                  </>
                ) : (
                  <>
                    <FiSave className="h-4 w-4" aria-hidden="true" /> Save changes
                  </>
                )}
              </AnimatedButton>
            </div>
          </form>
        </section>
      </div>
    </motion.div>
  );
};

export default Profile;
