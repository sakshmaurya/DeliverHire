import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Truck, AlertCircle, ArrowLeft, CheckCircle } from 'lucide-react';
import { Logo } from '../../components/common/Logo';

export const OtpVerifyPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const phone = searchParams.get('phone') || '';
  const redirectPath = searchParams.get('redirect') || '';
  const navigate = useNavigate();
  const { verifyOtp, sendOtp, isLoading } = useAuth();

  const [otp, setOtp] = useState('123456');
  const [error, setError] = useState('');
  const [resendNotice, setResendNotice] = useState('');

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await verifyOtp(phone, otp);
    if (success) {
      if (redirectPath) {
        navigate(redirectPath);
      } else {
        navigate('/employer/dashboard');
      }
    } else {
      setError('Invalid OTP code. Please enter 123456.');
    }
  };

  const handleResend = async () => {
    setError('');
    await sendOtp(phone);
    setResendNotice('New verification code sent! (Use 123456)');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <div className="flex justify-center">
          <Logo variant="dark" className="h-10 w-auto" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Verify Mobile Number
        </h2>
        <p className="text-xs text-slate-500">
          We sent a 6-digit code to <strong>+91 {phone}</strong>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-200 sm:rounded-3xl sm:px-10 space-y-6">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {resendNotice && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{resendNotice}</span>
            </div>
          )}

          <div className="p-3 bg-orange-50 rounded-xl text-xs text-orange-950 border border-orange-200">
            ⚡ Development Simulator: Default verification code is <strong>123456</strong>.
          </div>

          <form onSubmit={handleVerify} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-800 block mb-1 text-center">
                Enter 6-Digit OTP Code
              </label>
              <input
                type="text"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                className="w-full text-center tracking-widest text-2xl font-black py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] text-white font-bold text-sm shadow-md shadow-orange-500/20 transition active:scale-95 disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify & Continue'}
            </button>
          </form>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <Link to="/login" className="flex items-center gap-1 hover:text-slate-800">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
            </Link>
            <button
              onClick={handleResend}
              className="text-orange-500 font-bold hover:underline"
            >
              Resend OTP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <h2 className="text-2xl font-black text-slate-900">Reset Password</h2>
        <p className="text-xs text-slate-500">
          Enter your registered email address or phone to recover your account
        </p>
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-200 sm:rounded-3xl sm:px-10 space-y-4">
          {submitted ? (
            <div className="text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
              <p className="text-xs font-bold text-slate-800">Recovery instructions sent!</p>
              <Link to="/login" className="block text-xs font-bold text-orange-500 hover:underline">
                Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Email or Phone</label>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                  placeholder="e.g. employer@quickexpress.com"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#F97316] text-white font-bold"
              >
                Send Password Reset Link
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

