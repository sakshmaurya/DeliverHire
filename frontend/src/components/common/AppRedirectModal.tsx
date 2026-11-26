import React, { useState } from 'react';
import {
  X,
  Smartphone,
  Download,
  QrCode,
  Send,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { APP_CONFIG, isMobileDevice, triggerAppRedirection } from '../../utils/appRedirection';
import { Link } from 'react-router-dom';

interface AppRedirectModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetJobId?: number;
  jobTitle?: string;
}

export const AppRedirectModal: React.FC<AppRedirectModalProps> = ({
  isOpen,
  onClose,
  targetJobId,
  jobTitle,
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsSent, setSmsSent] = useState(false);
  const [isSendingSms, setIsSendingSms] = useState(false);

  if (!isOpen) return null;

  const isMobile = isMobileDevice();

  const handleLaunchApp = () => {
    const targetPath = targetJobId ? `job/${targetJobId}` : 'home';
    triggerAppRedirection({ targetPath });
  };

  const handleSendSms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 10) return;
    setIsSendingSms(true);
    setTimeout(() => {
      setIsSendingSms(false);
      setSmsSent(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">

        {/* Top Header Badge */}
        <div className="bg-[#0F172A] border-b border-slate-800 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-orange-500 rounded-lg">
              <Smartphone className="w-5 h-5 text-white" />
            </span>
            <div>
              <h3 className="font-bold text-base leading-tight">DeliverHire Mobile App</h3>
              <p className="text-xs text-slate-300">Direct hiring for delivery drivers & frontline jobs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Target Context if applying to a specific job */}
          {jobTitle && (
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-2xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#F97316] text-white flex items-center justify-center text-xs font-bold">
                ✓
              </div>
              <div className="flex-1 text-xs">
                <span className="text-slate-500 block">Applying for:</span>
                <span className="font-bold text-slate-800 line-clamp-1">{jobTitle}</span>
              </div>
            </div>
          )}

          {/* Quick Notice: Why the app? */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#F97316]" />
              <span>Direct Recruiter Calls on App</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Candidate applications and direct phone interviews are conducted directly via the verified <strong>DeliverHire Mobile App</strong>.
            </p>
          </div>

          {/* Action Choice: Mobile vs Desktop */}
          {isMobile ? (
            <div className="space-y-3">
              <button
                onClick={handleLaunchApp}
                className="w-full py-3.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition"
              >
                <Smartphone className="w-4 h-4" />
                <span>Open in DeliverHire App</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={APP_CONFIG.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4 text-[#F97316]" />
                <span>Download from Google Play Store</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-200">
              {/* QR Code Simulation */}
              <div className="flex flex-col items-center text-center p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="w-32 h-32 bg-slate-900 rounded-lg p-2 flex flex-col items-center justify-center text-white relative group">
                  <QrCode className="w-24 h-24 text-white" />
                  <span className="text-[10px] text-sky-400 font-mono mt-1">SCAN WITH PHONE</span>
                </div>
                <span className="text-[11px] font-semibold text-slate-600 mt-2">
                  Scan QR with Camera
                </span>
              </div>

              {/* SMS Input */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-800 block">
                  Get Download Link via SMS
                </span>
                {smsSent ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>SMS link sent to +91 {phoneNumber}!</span>
                  </div>
                ) : (
                  <form onSubmit={handleSendSms} className="space-y-2">
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Mobile Number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                        className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSendingSms || phoneNumber.length < 10}
                      className="w-full py-2 px-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:bg-slate-300 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Send className="w-3 h-3" />
                      <span>{isSendingSms ? 'Sending...' : 'Send Link'}</span>
                    </button>
                  </form>
                )}
                <div className="pt-2">
                  <a
                    href={APP_CONFIG.playStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-500 hover:underline"
                  >
                    <span>Direct Play Store Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Fallback / Desktop Web Candidate Testing Link */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Evaluating on desktop browser?</span>
            <Link
              to="/candidate/dashboard"
              onClick={onClose}
              className="text-orange-500 font-bold hover:underline flex items-center gap-1"
            >
              <span>Test Web Portal</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Footer Guarantee */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            100% Free for Delivery Riders
          </span>
          <span className="font-semibold text-slate-700">No Consultancy Fees</span>
        </div>
      </div>
    </div>
  );
};

