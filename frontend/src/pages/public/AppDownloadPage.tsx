import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Smartphone,
  Download,
  CheckCircle2,
  QrCode,
  ArrowRight,
  ShieldCheck,
  Star,
  Users,
  ExternalLink,
  Sparkles,
  Bike,
  Briefcase,
  MapPin,
  Clock,
  Phone
} from 'lucide-react';
import {
  APP_CONFIG,
  isMobileDevice,
  triggerAppRedirection
} from '../../utils/appRedirection';

export const AppDownloadPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsSent, setSmsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const isMobile = isMobileDevice();
  const target = searchParams.get('target');

  const handleSendSms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 10) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSmsSent(true);
    }, 800);
  };

  const handleDirectAppLaunch = () => {
    triggerAppRedirection({ targetPath: target || 'home' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section: Clean white background with crisp typography matching HomePage */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-100 bg-gradient-to-b from-orange-50/40 via-white to-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            {/* Offer Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/70 border border-orange-200/80 text-orange-900 text-xs font-bold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Official Candidate Mobile App</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Get Hired for Delivery Jobs in <span className="text-[#F97316]">24 Hours</span>
            </h1>

            {/* Subtitle with dark readable typography */}
            <p className="text-base text-slate-600 leading-relaxed max-w-lg font-medium">
              Direct connection with India's leading delivery fleets — Zomato, Swiggy, Blinkit, Shadowfax, Zepto, Flipkart & Amazon. Zero consultancy fees, guaranteed verified employers.
            </p>

            {/* Mobile Call-To-Action */}
            {isMobile ? (
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleDirectAppLaunch}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-base shadow-xl shadow-orange-500/25 flex items-center justify-center gap-3 transition"
                >
                  <Smartphone className="w-5 h-5 text-white" />
                  <span>Open DeliverHire App</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href={APP_CONFIG.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs transition"
                >
                  <Download className="w-4 h-4 text-orange-500" />
                  <span>Download on Google Play</span>
                </a>
              </div>
            ) : (
              /* Desktop: Phone SMS + QR Code in crisp card */
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 max-w-md shadow-sm">
                <h3 className="font-bold text-sm text-slate-900">
                  Send App Download Link to Your Mobile
                </h3>
                {smsSent ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Download link sent to +91 {phoneNumber}! Check your SMS.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSendSms} className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Mobile Number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                        className="w-full pl-11 pr-3 py-2.5 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition font-medium"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSending || phoneNumber.length < 10}
                      className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md shadow-orange-500/20 disabled:opacity-50 transition"
                    >
                      {isSending ? 'Sending...' : 'Send SMS'}
                    </button>
                  </form>
                )}
                <div className="flex items-center gap-4 pt-1 text-[11px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1 text-slate-600 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Free SMS
                  </span>
                  <span>•</span>
                  <a
                    href={APP_CONFIG.playStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline flex items-center gap-1 font-bold text-orange-600"
                  >
                    <span>Direct Play Store</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}

            {/* Micro Trust Stats */}
            <div className="flex items-center gap-6 pt-2 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span><strong>4.8</strong> Rating (15k+ reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-orange-600" />
                <span><strong>50,000+</strong> Active Riders</span>
              </div>
            </div>
          </div>

          {/* Right Phone Mockup & QR Showcase */}
          <div className="flex justify-center">
            <div className="relative w-72 sm:w-80 bg-slate-900 rounded-[40px] p-4 shadow-2xl border-4 border-slate-800">
              {/* Notch */}
              <div className="w-32 h-4 bg-slate-800 rounded-b-xl mx-auto mb-3"></div>

              {/* Screen Mockup */}
              <div className="bg-white rounded-[28px] overflow-hidden p-4 space-y-4 text-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#F97316] text-white flex items-center justify-center font-bold text-xs">
                      DH
                    </div>
                    <div>
                      <h4 className="text-xs font-bold leading-none">DeliverHire App</h4>
                      <span className="text-[9px] text-emerald-600 font-semibold">● Active Jobs: 850+</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                    Delhi-NCR
                  </span>
                </div>

                {/* Job Card Simulation in Phone */}
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-800">Blinkit Delivery Partner</span>
                    <span className="text-xs font-bold text-orange-600">₹25,000 - ₹35,000</span>
                  </div>
                  <p className="text-[10px] text-slate-500">10-Minute Grocery Delivery • Bike Required</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[9px] bg-orange-100 text-orange-900 font-bold px-1.5 py-0.5 rounded">
                      Immediate Joining
                    </span>
                    <button className="text-[10px] bg-[#F97316] text-white font-bold px-2.5 py-1 rounded-lg">
                      Call HR
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-800">Zomato Food Delivery</span>
                    <span className="text-xs font-bold text-orange-600">₹22,000 - ₹30,000</span>
                  </div>
                  <p className="text-[10px] text-slate-500">Flexible Shifts • Weekly Payouts</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                      Fuel Included
                    </span>
                    <button className="text-[10px] bg-[#F97316] text-white font-bold px-2.5 py-1 rounded-lg">
                      WhatsApp
                    </button>
                  </div>
                </div>

                {/* QR Code Block */}
                <div className="pt-2 text-center border-t border-slate-100">
                  <p className="text-[10px] text-slate-400 font-medium mb-2">Scan QR to install app on phone</p>
                  <div className="w-20 h-20 bg-slate-100 border border-slate-200 rounded-xl mx-auto flex items-center justify-center">
                    <QrCode className="w-14 h-14 text-slate-700" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose DeliverHire App Feature Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Why 50,000+ Riders Choose DeliverHire
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Find the highest paying delivery jobs near your home with direct recruiter calls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <Phone className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-bold text-base text-slate-900">Direct HR Calling</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Call the hiring manager directly in 1 tap without waiting for resume reviews or middleman agencies.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Bike className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-bold text-base text-slate-900">Verified Fleets Only</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Every job posting is phone-verified with clear breakdown of fuel allowance, per-order bonus, and payout cycle.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-bold text-base text-slate-900">Hyperlocal Delivery Hubs</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Select dark-stores, hubs, and restaurants within 3 to 5 km of your locality to minimize daily commute.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
