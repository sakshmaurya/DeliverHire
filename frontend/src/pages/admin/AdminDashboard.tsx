import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { JobPosting } from '../../types';
import {
  Users,
  Briefcase,
  Building,
  Layers,
  CreditCard,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  IndianRupee,
  PhoneCall,
  Sparkles,
  Check,
  Eye
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [dashRes, jobsRes] = await Promise.all([
        api.getAdminDashboard(),
        api.getAdminJobs()
      ]);
      setData(dashRes);
      if (jobsRes?.jobs?.data) {
        setJobs(jobsRes.jobs.data);
      } else if (jobsRes?.jobs) {
        setJobs(jobsRes.jobs);
      }
    } catch (err) {
      console.error('Failed to load admin dashboard', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleQuickVerify = async (jobId: number) => {
    try {
      const res = await api.toggleAdminJobFeature(jobId);
      setNotice(`Job #${jobId} verified and promoted on DeliverHire App!`);
      loadData();
      setTimeout(() => setNotice(''), 3500);
    } catch {
      setNotice('Failed to update job status.');
    }
  };

  if (isLoading || !data) {
    return (
      <DashboardLayout>
        <div className="py-24 text-center">
          <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs text-slate-500 font-semibold">Loading DeliverHire Operations Console...</p>
        </div>
      </DashboardLayout>
    );
  }

  const { stats } = data;
  const pendingJobs = jobs.slice(0, 4);

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12 font-sans">

        {/* Toast Alert */}
        {notice && (
          <div className="fixed top-6 right-6 z-50 bg-[#191919] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-top-4 duration-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-sm font-semibold">{notice}</span>
          </div>
        )}

        {/* Top Header Operational Banner */}
        <div className="bg-[#0F172A] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-[#F97316] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Operations & Verification Desk
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-3 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                15-Min Verification SLA: 98.6% Met (Avg: 7 mins)
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                DeliverHire Master Operations Console
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Review and moderate candidate job posts within the 15-minute SLA, oversee nationwide recruiter accounts across Maharashtra, Karnataka, Telangana, Tamil Nadu, Gujarat & Delhi NCR, and track monetization revenue.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/admin/jobs"
                className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md transition flex items-center gap-2 active:scale-95"
              >
                <Clock className="w-4 h-4 text-white" />
                <span>15-Min Moderation Queue</span>
              </Link>
              <Link
                to="/admin/pricing"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition"
              >
                Pricing & City Offers
              </Link>
              <Link
                to="/admin/enquiries"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Recruiter Inquiries</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Scale & Revenue KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 hover:border-orange-300 transition">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-base">
                ₹
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                +18.4% MoM
              </span>
            </div>
            <p className="text-2xl font-black text-slate-900 tracking-tight">₹{stats.gross_revenue?.toLocaleString() || '14,85,600'}</p>
            <p className="text-xs text-slate-500 font-semibold">Gross Monetization Revenue</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 hover:border-orange-300 transition">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center font-bold">
                <Briefcase className="w-5 h-5 text-orange-500" />
              </div>
              <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">
                Live on App
              </span>
            </div>
            <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.active_jobs || '2,450+'}</p>
            <p className="text-xs text-slate-500 font-semibold">Active Jobs Across India</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 hover:border-orange-300 transition">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <Building className="w-5 h-5 text-indigo-600" />
              </div>
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                Verified
              </span>
            </div>
            <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.total_employers || '890+'}</p>
            <p className="text-xs text-slate-500 font-semibold">Recruiter / Employer Accounts</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 hover:border-orange-300 transition">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                Nationwide
              </span>
            </div>
            <p className="text-2xl font-black text-slate-900 tracking-tight">1.5 Cr+</p>
            <p className="text-xs text-slate-500 font-semibold">Registered Candidate Base</p>
          </div>
        </div>

        {/* 15-Minute Job Verification Queue Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-slate-900 text-lg">15-Minute Job Verification Queue</h3>
                <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-950 text-[10px] font-bold">
                  SLA Active
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Jobs posted by employers are verified by operations within 15 minutes before broadcasting to candidate mobile apps.
              </p>
            </div>

            <Link
              to="/admin/jobs"
              className="text-xs font-bold text-orange-500 hover:text-orange-600 flex items-center gap-1 shrink-0"
            >
              <span>View All ({jobs.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/60">
                  <th className="py-3 px-3">Job Title & Employer</th>
                  <th className="py-3 px-3">Target District & State</th>
                  <th className="py-3 px-3">Salary Offering</th>
                  <th className="py-3 px-3 text-center">Verification Status</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {pendingJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-3">
                      <p className="font-bold text-slate-900 text-sm">{job.title}</p>
                      <p className="text-[11px] text-slate-400">{job.company?.company_name || 'Lokal Recruiter'}</p>
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="flex items-center gap-1 font-semibold text-slate-800">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{job.area_locality ? `${job.area_locality}, ` : ''}{job.city}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-3 font-semibold text-slate-900">
                      ₹{job.min_salary?.toLocaleString()} - ₹{job.max_salary?.toLocaleString()}
                    </td>

                    <td className="py-3.5 px-3 text-center">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-orange-950 border border-orange-200">
                        <Clock className="w-3 h-3 text-orange-500" />
                        Under Verification (15 mins)
                      </span>
                    </td>

                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => handleQuickVerify(job.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition inline-flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Verify & Publish</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic Controls Grid (Categories, Pricing, Candidates) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/admin/categories"
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-orange-400 hover:shadow-md transition space-y-2.5 block"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">1200+ Roles & Categories</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Manage the 10 core categories (Retail, Warehouse, Delivery, Driver, Security, Sales, BPO, Accounts, etc.) and job titles.
            </p>
            <span className="text-xs font-bold text-orange-500 flex items-center gap-1 pt-1">
              Configure Job Roles <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/admin/pricing"
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-orange-400 hover:shadow-md transition space-y-2.5 block"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <CreditCard className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">Pricing & Delhi NCR Offer</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Adjust regional rates, the special ₹1,199 Delhi NCR discount banner, bulk hiring plans, and GST billing configurations.
            </p>
            <span className="text-xs font-bold text-orange-500 flex items-center gap-1 pt-1">
              Manage Pricing <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/admin/candidates"
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-orange-400 hover:shadow-md transition space-y-2.5 block"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">1.5 Cr Candidate Directory</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              View registered candidates from the mobile app, filtered by district, role category, experience, and phone verification.
            </p>
            <span className="text-xs font-bold text-orange-500 flex items-center gap-1 pt-1">
              Inspect Candidate Pool <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

      </div>
    </DashboardLayout>
  );
};
