import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Truck, Phone, Star, Lock, Sparkles, AlertCircle, ArrowLeft } from 'lucide-react';
import { Logo } from '../../components/common/Logo';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '';
  const { login, sendOtp, quickDemoLogin, isLoading } = useAuth();

  const [mode, setMode] = useState<'otp' | 'password'>('otp');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleMobileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!mobileNumber || mobileNumber.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    const res = await sendOtp(mobileNumber);
    if (res.success) {
      navigate(`/otp-verify?phone=${encodeURIComponent(mobileNumber)}&redirect=${encodeURIComponent(redirectPath)}`);
    } else {
      setError(res.message || 'Failed to send OTP.');
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(mobileNumber, password);
    if (success) {
      navigate(redirectPath || '/employer/dashboard');
    } else {
      setError('Invalid mobile number or password.');
    }
  };

  const handleDemoClick = async (role: 'employer' | 'admin') => {
    await quickDemoLogin(role);
    if (redirectPath) {
      navigate(redirectPath);
    } else if (role === 'employer') {
      navigate('/employer/dashboard');
    } else if (role === 'admin') {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      {/* Top Header Logo (Matches Screenshot 5) */}
      <header className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <Logo variant="dark" className="h-9 w-auto" />
        <Link to="/" className="text-xs font-bold text-slate-500 hover:text-slate-800 transition flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </header>

      {/* 2-Column Split Content (Matches Screenshot 5) */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Column (Matches Screenshot 5) */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Where talent <br />meets opportunity
            </h1>
            <p className="text-slate-500 text-base font-medium">
              Hire faster, hire better with DeliverHire.
            </p>

            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-800">
                  Get direct calls from applicants
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Star className="w-4 h-4 fill-white" />
                </div>
                <span className="text-sm font-bold text-slate-800">
                  Trusted by 5Cr+ Candidates
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean White Card (Matches Screenshot 5) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-slate-200/80 space-y-6">
              
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Employer Login/ Signup
                </h2>
                <p className="text-xs text-slate-500">
                  Manage your candidate applicants and job postings
                </p>
              </div>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {mode === 'otp' ? (
                <form onSubmit={handleMobileSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-800 block">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      required
                      placeholder="10-digit mobile number"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full p-3.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || mobileNumber.length < 10}
                    className="w-full py-3.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] disabled:bg-slate-200 text-slate-950 font-black text-sm shadow-sm transition active:scale-95"
                  >
                    {isLoading ? 'Sending...' : 'Login'}
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setMode('password')}
                      className="text-xs font-bold text-slate-700 hover:text-orange-500 transition flex items-center justify-center gap-1 mx-auto"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Login with password</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handlePasswordSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-800 block">
                      Mobile Number / Email
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="10-digit mobile number or email"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full p-3.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-800 block">Password</label>
                      <Link to="/forgot-password" className="text-xs text-orange-500 hover:underline font-bold">
                        Forgot?
                      </Link>
                    </div>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full p-3.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] disabled:bg-slate-200 text-slate-950 font-black text-sm shadow-sm transition active:scale-95"
                  >
                    {isLoading ? 'Logging In...' : 'Sign In'}
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setMode('otp')}
                      className="text-xs font-bold text-slate-700 hover:text-orange-500 transition"
                    >
                      ← Back to Quick OTP Login
                    </button>
                  </div>
                </form>
              )}

              {/* 1-Click Demo Evaluation Shortcut */}
              <div className="pt-4 border-t border-slate-100 text-center space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Quick Evaluation Demo Logins
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleDemoClick('employer')}
                    className="p-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-950 text-xs font-black border border-orange-200 transition"
                  >
                    🏢 Employer / Recruiter
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDemoClick('admin')}
                    className="p-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 text-xs font-black border border-purple-200 transition"
                  >
                    🛡️ Admin / Verification Desk
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Bottom Micro Footer */}
      <footer className="py-4 border-t border-slate-100 text-center text-[11px] text-slate-400">
        DeliverHire Recruiter Platform • Connect with 1.5 Cr Verified Candidates
      </footer>
    </div>
  );
};
