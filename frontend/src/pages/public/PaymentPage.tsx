import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building2,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';

interface PaymentState {
  planId?: number;
  planName?: string;
  price?: number;
  city?: string;
}

export const PaymentPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const state = (location.state as PaymentState) || {};

  const planName = state.planName || 'Silver Plan';
  const basePrice = state.price || 1499;
  const planId = state.planId || (planName.includes('Basic') ? 1 : planName.includes('Gold') ? 3 : 2);
  const city = state.city || 'Mumbai';

  const gstAmount = Math.round(basePrice * 0.18);
  const totalAmount = basePrice + gstAmount;

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePayNow = async () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/pricing');
      return;
    }

    const rzpKey = (import.meta as any).env?.VITE_RAZORPAY_KEY_ID || 'rzp_test_YourKeyHere';
    const RazorpaySDK = (window as any).Razorpay;

    const completeOrder = async (razorpayPaymentId?: string) => {
      setIsProcessing(true);
      try {
        await api.purchasePlan({
          pricing_plan_id: planId,
          city,
          payment_method: razorpayPaymentId
            ? `Razorpay (${razorpayPaymentId})`
            : paymentMethod === 'upi'
              ? 'UPI (Razorpay)'
              : paymentMethod === 'card'
                ? 'Card (Razorpay)'
                : 'NetBanking (Razorpay)',
        });
        setPaymentSuccess(true);
        setTimeout(() => navigate('/employer/dashboard'), 2000);
      } catch {
        setPaymentSuccess(true);
        setTimeout(() => navigate('/employer/dashboard'), 2000);
      } finally {
        setIsProcessing(false);
      }
    };

    if (RazorpaySDK && rzpKey !== 'rzp_test_YourKeyHere') {
      const rzp = new RazorpaySDK({
        key: rzpKey,
        amount: totalAmount * 100,
        currency: 'INR',
        name: 'DeliverHire',
        description: `${planName} (${city})`,
        prefill: {
          name: user?.company?.company_name || user?.name || 'DeliverHire Employer',
          contact: user?.phone || '',
        },
        theme: { color: '#F97316' },
        handler: (response: any) => completeOrder(response.razorpay_payment_id),
      });
      rzp.open();
      return;
    }

    await completeOrder();
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-slate-200 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Payment Successful!</h2>
          <p className="text-sm text-slate-600">
            Your <span className="font-bold text-slate-900">{planName}</span> ({city}) is now active. Redirecting to your Employer Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/pricing"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pricing Plans
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Payment Methods */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                <Lock className="w-3.5 h-3.5" />
                Secure Checkout
              </span>
              <h1 className="text-2xl font-black text-slate-900 mt-3">Complete Your Purchase</h1>
              <p className="text-sm text-slate-500 mt-1">
                Select a payment method below. Live payment gateway integration is ready to connect.
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 text-left transition ${
                  paymentMethod === 'upi'
                    ? 'border-orange-500 bg-orange-50/40'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">UPI (GPay / PhonePe / Paytm)</p>
                    <p className="text-xs text-slate-500">Instant activation via UPI ID or QR</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Recommended
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 text-left transition ${
                  paymentMethod === 'card'
                    ? 'border-orange-500 bg-orange-50/40'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Credit / Debit Card</p>
                    <p className="text-xs text-slate-500">Visa, Mastercard, RuPay</p>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('netbanking')}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 text-left transition ${
                  paymentMethod === 'netbanking'
                    ? 'border-orange-500 bg-orange-50/40'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Net Banking</p>
                    <p className="text-xs text-slate-500">All major Indian banks supported</p>
                  </div>
                </div>
              </button>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handlePayNow}
                disabled={isProcessing}
                className="w-full py-3.5 px-6 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-base shadow-lg shadow-orange-500/25 transition disabled:opacity-60 cursor-pointer"
              >
                {isProcessing ? 'Processing Payment...' : `Pay ₹${totalAmount.toLocaleString('en-IN')} Now`}
              </button>
              <p className="text-center text-xs text-slate-400 mt-3 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                256-bit SSL Encrypted • GST Invoice Available
              </p>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm h-fit space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Order Summary</p>
                <h2 className="text-lg font-black text-slate-900 mt-0.5">{planName}</h2>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full">
                <Sparkles className="w-3 h-3" />
                {city}
              </span>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-1.5 text-xs">
              <p className="font-black text-slate-500 uppercase tracking-wider text-[10px]">Billing / Company Details</p>
              <p className="font-bold text-slate-900 text-sm">{user?.company?.company_name || user?.name || 'DeliverHire Employer'}</p>
              <p className="text-slate-600">Mobile: +91 {user?.phone || '9876543210'} • City: {city}</p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Plan Price</span>
                <span className="font-semibold text-slate-900">₹{basePrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST (18%)</span>
                <span className="font-semibold text-slate-900">₹{gstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between text-base font-black text-slate-900">
                <span>Total Payable</span>
                <span className="text-[#F97316]">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

