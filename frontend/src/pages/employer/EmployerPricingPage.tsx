import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { PricingPlan } from '../../types';
import { Check, CreditCard, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export const EmployerPricingPage: React.FC = () => {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [activeSub, setActiveSub] = useState<any>(null);
  const [purchasingPlan, setPurchasingPlan] = useState<number | null>(null);
  const [successNotice, setSuccessNotice] = useState('');

  const loadData = async () => {
    const [plansRes, dashRes] = await Promise.all([
      api.getPricingPlans('Mumbai'),
      api.getEmployerDashboard(),
    ]);
    if (plansRes.plans) setPlans(plansRes.plans);
    if (dashRes.stats) setActiveSub(dashRes.stats);
  };

  useEffect(() => {
    loadData();
  }, []);

  const navigate = useNavigate();
  const plansScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollPlans = (direction: 'left' | 'right') => {
    if (!plansScrollRef.current) return;
    plansScrollRef.current.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  const handleBuy = (plan: PricingPlan) => {
    navigate('/payment', {
      state: {
        planId: plan.id,
        planName: plan.name,
        price: plan.price,
        city: 'Mumbai',
      },
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="pb-4 border-b border-slate-200">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Subscription Plans & Credits
          </h2>
          <p className="text-xs text-slate-500">
            Manage your recruitment packages, purchase job posting slots, and unlock candidate WhatsApp leads.
          </p>
        </div>

        {successNotice && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successNotice}</span>
          </div>
        )}

        {/* Current Entitlements Box */}
        {activeSub && (
          <div className="bg-gradient-to-r from-[#0F172A] via-[#C2410C] to-[#0F172A] border border-orange-500/30 rounded-3xl p-6 sm:p-7 text-white shadow-xl shadow-slate-950/20 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider bg-orange-500/25 text-orange-200 border border-orange-400/40 px-3 py-1 rounded-full inline-block">
                  Active Package
                </span>
                <h3 className="text-2xl font-black mt-2 text-white">
                  {activeSub.plan_name || 'No Active Plan'}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center text-orange-400">
                <CreditCard className="w-6 h-6" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1 text-center text-xs">
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15 backdrop-blur-md">
                <p className="text-2xl font-black text-white">{activeSub.job_posts_remaining || 0}</p>
                <p className="text-[11px] font-bold text-orange-200 mt-1 uppercase tracking-wider">Job Posts Left</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15 backdrop-blur-md">
                <p className="text-2xl font-black text-white">{activeSub.candidate_unlocks_remaining || 0}</p>
                <p className="text-[11px] font-bold text-orange-200 mt-1 uppercase tracking-wider">Rider Contacts Left</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15 backdrop-blur-md">
                <p className="text-2xl font-black text-white">{activeSub.whatsapp_alerts_remaining || 0}</p>
                <p className="text-[11px] font-bold text-orange-200 mt-1 uppercase tracking-wider">WhatsApp Blasts</p>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Swipe Controls */}
        <div className="flex md:hidden items-center justify-between px-1">
          <span className="text-xs font-semibold text-slate-500">👉 Swipe to compare plans</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollPlans('left')}
              aria-label="Previous plan"
              className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollPlans('right')}
              aria-label="Next plan"
              className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Plans Grid (Swipeable on Mobile, 3-col Grid on Desktop) */}
        <div
          ref={plansScrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 pt-2 -mx-1 px-1 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible items-stretch"
        >
          {plans.filter(p => p.tier !== 'custom').map((plan) => (
            <div
              key={plan.id}
              className={`min-w-[85%] sm:min-w-[62%] md:min-w-0 snap-center bg-white rounded-3xl p-5 sm:p-6 border flex flex-col justify-between h-full shadow-sm hover:border-orange-500 transition ${plan.is_popular ? 'border-2 border-orange-500 shadow-xl' : 'border-slate-200'
                }`}
            >
              <div className="space-y-4">
                <div className="min-h-[24px] flex items-center">
                  {plan.is_popular && (
                    <span className="inline-block bg-orange-100 text-orange-900 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                      Recommended
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{plan.name}</h4>
                  <p className="text-2xl font-black text-slate-900 mt-2">
                    ₹{plan.price.toLocaleString()}
                    <span className="text-xs font-normal text-slate-500"> / {plan.validity_days} days</span>
                  </p>
                </div>

                <div className="space-y-2 text-xs border-y border-slate-100 py-3 font-semibold text-slate-700">
                  <p>✓ {plan.job_posts_count} Active Job Posts</p>
                  <p>✓ {plan.candidate_unlocks} Rider Contacts Unlocked</p>
                  <p>✓ {plan.whatsapp_alerts_count} WhatsApp Broadcasts</p>
                  <p>✓ {plan.top_featured_days} Days Top Boost</p>
                </div>

                <ul className="space-y-1.5 text-[11px] text-slate-600">
                  {plan.features.slice(4).map((f, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => handleBuy(plan)}
                  disabled={purchasingPlan === plan.id}
                  className="w-full py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md shadow-orange-500/25 transition disabled:opacity-50"
                >
                  {purchasingPlan === plan.id ? 'Processing...' : `Upgrade to ${plan.name}`}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
};

