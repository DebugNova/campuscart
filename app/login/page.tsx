'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Lock, 
  Mail, 
  CheckCircle2, 
  KeyRound, 
  Crown, 
  UserCheck, 
  ArrowLeft,
  Loader2,
  Check
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';

  const { 
    isAuthenticated, 
    currentUser, 
    colleges, 
    availableUsers, 
    loginWithDemo, 
    loginWithGoogle, 
    loginWithEmail,
    logout 
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'demo' | 'google' | 'email'>('demo');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [selectedCollege, setSelectedCollege] = useState('rgu');
  const [studentName, setStudentName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleStep, setGoogleStep] = useState<'select' | 'custom' | 'authorizing'>('select');
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [customGoogleName, setCustomGoogleName] = useState('');

  // Pre-fill Kaustab user from available users
  const kaustabUser = availableUsers.find(u => u.id === 'user_kaustab') || availableUsers[0];

  const handleDemoLogin = (userId: string = 'user_kaustab') => {
    setIsSubmitting(true);
    setTimeout(() => {
      loginWithDemo(userId);
      setIsSubmitting(false);
      router.push(redirectUrl);
    }, 400);
  };

  const handleGoogleLogin = async (email?: string, name?: string) => {
    setIsSubmitting(true);
    setGoogleStep('authorizing');
    setTimeout(async () => {
      await loginWithGoogle({
        email: email || 'kaustab.borah44@gmail.com',
        name: name || 'Kaustab Borah',
        collegeId: selectedCollege
      });
      setIsSubmitting(false);
      setShowGoogleModal(false);
      router.push(redirectUrl);
    }, 700);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    setIsSubmitting(true);
    setTimeout(async () => {
      await loginWithEmail(emailInput.trim(), selectedCollege, studentName.trim() || undefined);
      setIsSubmitting(false);
      router.push(redirectUrl);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 via-white to-gray-50 flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Bar Navigation */}
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Verified Student Only Network</span>
        </div>
      </div>

      {/* Main Authentication Container */}
      <div className="max-w-lg mx-auto w-full my-auto py-6">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <span className="text-2xl font-black tracking-tight text-gray-900">
                Campus<span className="text-indigo-600">Mart</span>
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-indigo-500">
                Student Exchange
              </span>
            </div>
          </Link>
          <h1 className="mt-4 text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Log in to CampusMart
          </h1>
          <p className="mt-1.5 text-sm text-gray-600 max-w-sm mx-auto">
            Trade electronics, textbooks, hostel gear & campus essentials with verified classmates.
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-200 p-6 sm:p-8">
          
          {/* Current Session Banner if already logged in */}
          {isAuthenticated && currentUser && (
            <div className="mb-6 p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="w-10 h-10 rounded-full object-cover border border-white shadow-sm"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-gray-900">{currentUser.name}</p>
                    {currentUser.role === 'admin' && (
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded">
                        Admin 👑
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{currentUser.college_name}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => router.push(redirectUrl)}
                  className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors"
                >
                  Continue
                </button>
                <button
                  onClick={() => logout()}
                  className="px-3 py-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          )}

          {/* Quick 1-Click Demo Login for Kaustab Borah (Default Account & Admin) */}
          <div className="mb-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-indigo-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-wider font-bold">
                <span className="bg-white px-3 text-indigo-600 flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5 text-amber-500" />
                  Instant Demo Access (Default)
                </span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-purple-50 border-2 border-indigo-200 hover:border-indigo-400 transition-all shadow-sm group">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={kaustabUser.avatar}
                      alt={kaustabUser.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500 shadow-md"
                    />
                    <span className="absolute -bottom-1 -right-1 bg-amber-500 text-white p-0.5 rounded-full ring-2 ring-white" title="Administrator">
                      <Crown className="w-3 h-3" />
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-gray-900 text-sm">{kaustabUser.name}</span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
                        <ShieldCheck className="w-3 h-3 text-indigo-600" /> Admin
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{kaustabUser.college_name}</p>
                    <p className="text-[11px] text-gray-400">{kaustabUser.email}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleDemoLogin('user_kaustab')}
                  disabled={isSubmitting}
                  id="demo-login-kaustab-btn"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-200 transition-all flex items-center gap-1.5 shrink-0 active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Demo Login</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Social Google Sign-in */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => setShowGoogleModal(true)}
              id="google-signin-btn"
              type="button"
              className="w-full py-3 px-4 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 rounded-xl text-sm font-bold shadow-xs hover:bg-gray-50 transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
              {/* Google colorful SVG */}
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-wider font-semibold">
              <span className="bg-white px-3 text-gray-500">Or use university email</span>
            </div>
          </div>

          {/* Campus Email Login Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Select Your Campus
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  className="w-full pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all cursor-pointer"
                >
                  {colleges.map(college => (
                    <option key={college.id} value={college.id}>
                      {college.name} ({college.shortName})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                College / Student Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="e.g. kaustab@rgu.ac.in or gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Password / Campus PIN
                </label>
                <span className="text-[11px] text-indigo-600 hover:underline cursor-pointer">
                  Forgot PIN?
                </span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              id="submit-email-login-btn"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Sign In with University Email</span>
                </>
              )}
            </button>
          </form>

          {/* Alternate Demo Accounts Drawer */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center mb-3">
              Other Demo Student Personas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {availableUsers
                .filter(u => u.id !== 'user_kaustab')
                .slice(0, 4)
                .map(user => (
                  <button
                    key={user.id}
                    onClick={() => handleDemoLogin(user.id)}
                    className="p-2 rounded-xl bg-gray-50 hover:bg-indigo-50 border border-gray-100 hover:border-indigo-200 flex items-center gap-2.5 text-left transition-colors cursor-pointer group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-gray-900 truncate group-hover:text-indigo-700">{user.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{user.college_name.split(' ')[0]}</p>
                    </div>
                  </button>
                ))}
            </div>
          </div>

        </div>

        {/* Security and Trust Footer */}
        <div className="mt-6 text-center text-xs text-gray-500 space-y-1">
          <p className="flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero spam. No off-campus third-party sellers.</span>
          </p>
          <p>
            By continuing, you agree to CampusMart&apos;s <Link href="/safety" className="text-indigo-600 underline">Campus Safety Rules</Link> and Student Code.
          </p>
        </div>
      </div>

      {/* Google Sign-in Interactive Dialog */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 text-left">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
                <span className="font-bold text-gray-900 text-sm">Sign in with Google</span>
              </div>
              <button
                onClick={() => setShowGoogleModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              Choose a Google account to continue to <strong>CampusMart Student Exchange</strong>.
            </p>

            {googleStep === 'select' && (
              <div className="space-y-2">
                {/* Default Kaustab Borah Google Account */}
                <button
                  onClick={() => handleGoogleLogin('kaustab.borah44@gmail.com', 'Kaustab Borah')}
                  disabled={isSubmitting}
                  className="w-full p-3 rounded-2xl border border-indigo-200 bg-indigo-50/50 hover:bg-indigo-100/50 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={kaustabUser.avatar} 
                      alt="Kaustab Borah" 
                      className="w-10 h-10 rounded-full object-cover border border-white"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold text-gray-900">Kaustab Borah</p>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1 py-0.2 rounded">Admin</span>
                      </div>
                      <p className="text-[11px] text-gray-500">kaustab.borah44@gmail.com</p>
                      <p className="text-[10px] text-indigo-600 font-semibold">Royal Global University</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                </button>

                {/* Custom Google Account Option */}
                <button
                  onClick={() => setGoogleStep('custom')}
                  className="w-full p-3 rounded-2xl border border-gray-200 hover:bg-gray-50 flex items-center gap-3 text-left transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-sm">
                    +
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Use another Google account</p>
                    <p className="text-[11px] text-gray-500">Sign in with your student Google Workspace</p>
                  </div>
                </button>
              </div>
            )}

            {googleStep === 'custom' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    value={customGoogleName}
                    onChange={(e) => setCustomGoogleName(e.target.value)}
                    placeholder="e.g. Kaustab Borah"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Google Email Address</label>
                  <input
                    type="email"
                    value={customGoogleEmail}
                    onChange={(e) => setCustomGoogleEmail(e.target.value)}
                    placeholder="e.g. yourname@gmail.com or @college.edu"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setGoogleStep('select')}
                    className="flex-1 py-2 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => handleGoogleLogin(customGoogleEmail || 'kaustab.borah44@gmail.com', customGoogleName || 'Student User')}
                    disabled={isSubmitting}
                    className="flex-1 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl"
                  >
                    Authorize Sign In
                  </button>
                </div>
              </div>
            )}

            {googleStep === 'authorizing' && (
              <div className="py-8 text-center space-y-3">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
                <p className="text-sm font-bold text-gray-900">Authorizing with Google...</p>
                <p className="text-xs text-gray-500">Connecting institutional credentials securely</p>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] text-gray-400 text-center">
              To continue, Google will share your name, email address, and profile picture with CampusMart.
            </div>
          </div>
        </div>
      )}

      {/* Simple Footer */}
      <footer className="max-w-4xl mx-auto w-full text-center text-xs text-gray-400 pt-4">
        © {new Date().getFullYear()} CampusMart — Safe, localized student marketplace.
      </footer>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
