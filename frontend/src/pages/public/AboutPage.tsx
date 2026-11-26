import React from 'react';
import { Truck, ShieldCheck, Users, Award, MapPin } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
            About DeliverHire
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Building India's <span className="text-orange-500">Frontline Workforce</span>
          </h1>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Helping over 1 Lakh businesses and recruiters hire verified candidates across 120+ districts in 24 hours.
          </p>
        </div>

        <div className="prose prose-sm text-slate-700 max-w-none space-y-6 text-xs sm:text-sm leading-relaxed">
          <p>
            DeliverHire was founded with a singular conviction: businesses cannot afford to spend 2 to 3 weeks waiting for frontline and delivery staff to join.
          </p>
          <p>
            Traditional job boards treat local hiring like corporate desk hiring, resulting in high candidate no-show rates, missing documents, and slow hiring cycles.
          </p>
          <p>
            DeliverHire re-imagined the hiring experience from the ground up: AI screening, hyper-local district targeting within a 3 to 7 km radius, and direct phone calls and WhatsApp communication so businesses hire within 24 hours.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-2">
            <p className="text-3xl font-black text-orange-500">1,80,000+</p>
            <p className="text-xs font-bold text-slate-800">Verified Riders</p>
            <p className="text-[11px] text-slate-500">Screened for bike ownership & valid DL</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-2">
            <p className="text-3xl font-black text-slate-900">35+</p>
            <p className="text-xs font-bold text-slate-800">Cities Covered</p>
            <p className="text-[11px] text-slate-500">Delhi-NCR, Bengaluru, Mumbai, Pune, Tier 2/3</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center space-y-2">
            <p className="text-3xl font-black text-orange-500">15 Mins</p>
            <p className="text-xs font-bold text-slate-800">Response Speed</p>
            <p className="text-[11px] text-slate-500">First applicant call received on average</p>
          </div>
        </div>
      </div>
    </div>
  );
};

