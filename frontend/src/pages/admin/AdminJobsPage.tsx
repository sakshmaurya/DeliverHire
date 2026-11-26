import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { JobPosting } from '../../types';
import {
  Star,
  ShieldCheck,
  Eye,
  CheckCircle,
  AlertCircle,
  Trash2,
  Clock,
  Check,
  MapPin,
  Users,
  IndianRupee,
  Filter,
  ExternalLink,
  X
} from 'lucide-react';

export const AdminJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'active' | 'featured'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);

  const fetchJobs = async () => {
    setIsLoading(true);
    const res = await api.getAdminJobs();
    if (res.jobs?.data) {
      setJobs(res.jobs.data);
    } else if (res.jobs) {
      setJobs(res.jobs);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleToggleFeature = async (id: number) => {
    const res = await api.toggleAdminJobFeature(id);
    if (res.success) {
      setNotice(res.message);
      fetchJobs();
      setTimeout(() => setNotice(''), 3000);
    }
  };

  const handleVerifyJob = async (job: JobPosting) => {
    try {
      await api.toggleJobStatus(job.id, 'active');
      setNotice(`Job #${job.id} verified and published live on DeliverHire App!`);
      fetchJobs();
      setTimeout(() => setNotice(''), 3000);
    } catch {
      setNotice('Error verifying job.');
    }
  };

  const handleDeactivate = async (jobId: number) => {
    try {
      await api.toggleJobStatus(jobId, 'paused');
      setNotice(`Job #${jobId} status updated.`);
      fetchJobs();
      setTimeout(() => setNotice(''), 3000);
    } catch {
      setNotice('Failed to update status.');
    }
  };

  const filteredJobs = jobs.filter((j) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return j.status === 'paused' || j.status === 'draft';
    if (activeTab === 'active') return j.status === 'active' || !j.status;
    if (activeTab === 'featured') return j.is_featured;
    return true;
  });

  const pendingCount = jobs.filter((j) => j.status === 'paused' || j.status === 'draft').length;
  const activeCount = jobs.filter((j) => j.status === 'active' || !j.status).length;
  const featuredCount = jobs.filter((j) => j.is_featured).length;

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-6xl mx-auto pb-12 font-sans">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Job Verification & Moderation Desk
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-950 border border-orange-200 text-xs font-bold">
                15-Min SLA
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Review incoming recruiter posts, enforce wage integrity, assign Featured badges, and publish to the DeliverHire mobile app.
            </p>
          </div>
        </div>

        {notice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 text-xs font-bold">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl transition ${activeTab === 'all'
              ? 'bg-[#0F172A] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            All Postings ({jobs.length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${activeTab === 'pending'
              ? 'bg-[#F97316] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Under Verification ({pendingCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 rounded-xl transition ${activeTab === 'active'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            Active on DeliverHire App ({activeCount})
          </button>
          <button
            onClick={() => setActiveTab('featured')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${activeTab === 'featured'
              ? 'bg-[#F97316] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
              }`}
          >
            <Star className="w-3.5 h-3.5 fill-white text-white" />
            <span>Top Featured ({featuredCount})</span>
          </button>
        </div>

        {/* Jobs Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/60">
                  <th className="py-3.5 px-4">Job Title & Employer</th>
                  <th className="py-3.5 px-4">Location / District</th>
                  <th className="py-3.5 px-4">Salary Range</th>
                  <th className="py-3.5 px-4 text-center">Featured Placement</th>
                  <th className="py-3.5 px-4 text-center">App Status</th>
                  <th className="py-3.5 px-4 text-right">Verification Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading moderation queue...</td>
                  </tr>
                ) : filteredJobs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No jobs found in this tab.
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map((job) => {
                    const isPending = job.status === 'paused' || job.status === 'draft';

                    return (
                      <tr key={job.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-4 px-4">
                          <p className="font-bold text-slate-900 text-sm">{job.title}</p>
                          <p className="text-[11px] text-slate-400">{job.company?.company_name || 'QuickExpress Logistics'}</p>
                        </td>

                        <td className="py-4 px-4 font-semibold text-slate-800">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{job.area_locality ? `${job.area_locality}, ` : ''}{job.city}</span>
                          </div>
                        </td>

                        <td className="py-4 px-4 font-semibold text-slate-900">
                          ₹{job.min_salary?.toLocaleString()} - ₹{job.max_salary?.toLocaleString()}
                        </td>

                        <td className="py-4 px-4 text-center">
                          <button
                            onClick={() => handleToggleFeature(job.id)}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold transition ${job.is_featured
                              ? 'bg-orange-100 text-orange-950 border border-orange-300'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                              }`}
                          >
                            <Star className={`w-3 h-3 ${job.is_featured ? 'fill-blue-600 text-orange-500' : ''}`} />
                            <span>{job.is_featured ? 'Featured' : 'Standard'}</span>
                          </button>
                        </td>

                        <td className="py-4 px-4 text-center">
                          {isPending ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-orange-950 border border-orange-200">
                              <Clock className="w-3 h-3 text-orange-500" />
                              Under Verification
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              Active on DeliverHire App
                            </span>
                          )}
                        </td>

                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {isPending ? (
                              <button
                                onClick={() => handleVerifyJob(job)}
                                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition inline-flex items-center gap-1"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Verify</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => handleDeactivate(job.id)}
                                className="px-2.5 py-1.5 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 text-xs font-semibold transition"
                              >
                                Deactivate
                              </button>
                            )}

                            <button
                              onClick={() => setSelectedJob(job)}
                              className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs transition"
                            >
                              Inspect
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inspect Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-5 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="font-bold text-base text-slate-900">{selectedJob.title}</h3>
                  <p className="text-xs text-slate-500">Job #{selectedJob.id} Details</p>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <p className="text-slate-500">Recruiter / Employer:</p>
                  <p className="font-bold text-slate-900">{selectedJob.company?.company_name || 'Employer'}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <p className="text-slate-500">Salary Band:</p>
                    <p className="font-bold text-slate-900">₹{selectedJob.min_salary} - ₹{selectedJob.max_salary}/mo</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <p className="text-slate-500">Open Vacancies:</p>
                    <p className="font-bold text-slate-900">{selectedJob.vacancies} Openings</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <p className="text-slate-500">Location:</p>
                  <p className="font-bold text-slate-900">{selectedJob.area_locality}, {selectedJob.city}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <p className="text-slate-500">Job Description:</p>
                  <p className="text-slate-700 whitespace-pre-line leading-relaxed">{selectedJob.description}</p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleVerifyJob(selectedJob);
                    setSelectedJob(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                >
                  Approve & Broadcast to App
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};
