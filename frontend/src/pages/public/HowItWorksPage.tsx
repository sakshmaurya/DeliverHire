import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building, Bike, CheckCircle, ArrowRight, PhoneCall, ShieldCheck, Clock } from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'employer' | 'candidate'>('employer');

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
            Platform Walkthrough
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            How DeliverHire Works
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm">
            Learn how businesses hire verified delivery riders in 24 hours, and how delivery riders secure reliable jobs with fast weekly payouts.
          </p>

          {/* Toggle Tab */}
          <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200 mt-4">
            <button
              onClick={() => setActiveTab('employer')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition ${activeTab === 'employer'
                ? 'bg-[#F97316] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Building className="w-4 h-4" />
              <span>For Employers & Fleets</span>
            </button>
            <button
              onClick={() => setActiveTab('candidate')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition ${activeTab === 'candidate'
                ? 'bg-[#F97316] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Bike className="w-4 h-4" />
              <span>For Delivery Riders</span>
            </button>
          </div>
        </div>

        {/* Employer Workflow */}
        {activeTab === 'employer' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                <span className="w-10 h-10 rounded-xl bg-[#F97316] text-white font-black text-sm flex items-center justify-center">1</span>
                <h3 className="font-bold text-slate-900 text-base">Create Your Delivery Job</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Fill in your hub locality, salary, fuel allowance, and whether the rider needs an own bike and driving licence.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                <span className="w-10 h-10 rounded-xl bg-[#F97316] text-white font-black text-sm flex items-center justify-center">2</span>
                <h3 className="font-bold text-slate-900 text-base">Broadcast to Nearby Riders</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your opening is automatically pushed via WhatsApp alerts to registered, verified riders living within 5 km of your location.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
                <span className="w-10 h-10 rounded-xl bg-[#F97316] text-white font-black text-sm flex items-center justify-center">3</span>
                <h3 className="font-bold text-slate-900 text-base">Direct Interview & Onboarding</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Receive candidate phone calls directly or tap their WhatsApp to verify Aadhaar/DL and schedule their first shift.
                </p>
              </div>
            </div>

            <div className="text-center pt-4">
              <Link
                to="/employer/jobs/create"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] text-white font-bold text-xs shadow-md transition"
              >
                <span>Post a Job in 3 Minutes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* Candidate Workflow */}
        {activeTab === 'candidate' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-orange-50/50 p-6 rounded-3xl border border-orange-200 space-y-3">
                <span className="w-10 h-10 rounded-xl bg-[#F97316] text-white font-black text-sm flex items-center justify-center">1</span>
                <h3 className="font-bold text-slate-900 text-base">Register with Phone Number</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sign up in 30 seconds with OTP. Tell us whether you have a bike, scooter, and driving licence.
                </p>
              </div>

              <div className="bg-orange-50/50 p-6 rounded-3xl border border-orange-200 space-y-3">
                <span className="w-10 h-10 rounded-xl bg-[#F97316] text-white font-black text-sm flex items-center justify-center">2</span>
                <h3 className="font-bold text-slate-900 text-base">Browse High-Paying Delivery Jobs</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Filter by your area, daily working hours, and fuel allowance. View companies offering ₹18,000 - ₹35,000 monthly.
                </p>
              </div>

              <div className="bg-orange-50/50 p-6 rounded-3xl border border-orange-200 space-y-3">
                <span className="w-10 h-10 rounded-xl bg-[#F97316] text-white font-black text-sm flex items-center justify-center">3</span>
                <h3 className="font-bold text-slate-900 text-base">Apply & Connect with Employer</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Apply with 1 tap. The hiring manager calls you directly to confirm your joining date and location.
                </p>
              </div>
            </div>

            <div className="text-center pt-4">
              <Link
                to="/download-app"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-slate-950 font-black text-xs shadow-md transition"
              >
                <span>Download Candidate App on Google Play</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

