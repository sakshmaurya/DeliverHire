import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { PricingPlan } from '../../types';
import { CreditCard, Edit, CheckCircle, Save, Sparkles, Tag, Check, X } from 'lucide-react';

export const AdminPricingPage: React.FC = () => {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
  const [notice, setNotice] = useState('');

  const fetchPlans = async () => {
    const res = await api.getAdminPricing();
    if (res.plans) setPlans(res.plans);
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;
    const res = await api.updateAdminPricing(editingPlan.id, editingPlan);
    if (res.success) {
      setNotice(`Updated ${editingPlan.name} rates successfully`);
      setEditingPlan(null);
      fetchPlans();
      setTimeout(() => setNotice(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-6xl mx-auto pb-12 font-sans">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Pricing Engine & Regional Offers
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold">
                Live Monetization
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Configure employer recruitment tiers, candidate contact unlock packs, and location-specific discount promotions.
            </p>
          </div>
        </div>

        {/* Delhi NCR Special Offer Banner Control */}
        <div className="bg-orange-50/80 border border-orange-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="p-2 rounded-xl bg-[#F97316] text-white font-bold shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-black text-slate-900 text-sm">Delhi NCR Special Offer Banner: ACTIVE</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                  Top of Website
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Displays: "SPECIAL OFFER · DELHI NCR: Hire verified candidates, job listings start at just ₹1,199" across all pages.
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-orange-950 bg-white px-3 py-1.5 rounded-xl border border-orange-200 shrink-0">
            Offer Code: NCR40
          </span>
        </div>

        {notice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between hover:border-orange-300 transition"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-900 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
                  Tier: {p.tier}
                </span>
                <h4 className="font-bold text-slate-900 text-base">{p.name}</h4>
                <p className="text-2xl font-black text-slate-900">₹{p.price.toLocaleString()}</p>
                <div className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <p>Validity: <strong>{p.validity_days} Days</strong></p>
                  <p>Job Posts: <strong>{p.job_posts_count} Active</strong></p>
                  <p>Candidate Unlocks: <strong>{p.candidate_unlocks} Contacts</strong></p>
                  <p>WhatsApp Alerts: <strong>{p.whatsapp_alerts_count} Included</strong></p>
                </div>
              </div>

              <button
                onClick={() => setEditingPlan(p)}
                className="w-full py-2.5 rounded-xl border border-slate-200 hover:border-orange-500 hover:bg-orange-50 text-slate-800 font-bold text-xs transition flex items-center justify-center gap-1.5"
              >
                <Edit className="w-3.5 h-3.5 text-orange-500" />
                <span>Edit Pricing Rates</span>
              </button>
            </div>
          ))}
        </div>

        {/* Edit Modal */}
        {editingPlan && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-black text-slate-900 text-base">Edit {editingPlan.name}</h3>
                <button
                  onClick={() => setEditingPlan(null)}
                  className="p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-3.5 text-xs">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Price (₹ INR)</label>
                  <input
                    type="number"
                    required
                    value={editingPlan.price}
                    onChange={(e) => setEditingPlan({ ...editingPlan, price: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500 font-bold text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">Job Postings Allowed</label>
                    <input
                      type="number"
                      required
                      value={editingPlan.job_posts_count}
                      onChange={(e) => setEditingPlan({ ...editingPlan, job_posts_count: Number(e.target.value) })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-800 block mb-1">Candidate Unlocks</label>
                    <input
                      type="number"
                      required
                      value={editingPlan.candidate_unlocks}
                      onChange={(e) => setEditingPlan({ ...editingPlan, candidate_unlocks: Number(e.target.value) })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md transition active:scale-95"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};
