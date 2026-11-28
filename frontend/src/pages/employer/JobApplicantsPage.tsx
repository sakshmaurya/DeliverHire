import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { JobPosting, JobApplication } from '../../types';
import { 
  ArrowLeft, 
  PhoneCall, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  UserCheck, 
  Bike, 
  ShieldCheck,
  FileText
} from 'lucide-react';

export const JobApplicantsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<JobPosting | null>(null);
  const [applicants, setApplicants] = useState<JobApplication[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [interviewAppId, setInterviewAppId] = useState<number | null>(null);
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewMode, setInterviewMode] = useState<'online' | 'offline' | 'phone'>('online');
  const [interviewLink, setInterviewLink] = useState('');
  const [interviewNotes, setInterviewNotes] = useState('');
  const [isScheduling, setIsScheduling] = useState(false);

  const handleScheduleInterview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interviewAppId || !interviewDate) return;
    setIsScheduling(true);
    try {
      await api.scheduleInterview({
        job_application_id: interviewAppId,
        scheduled_at: interviewDate,
        mode: interviewMode,
        location_or_link: interviewLink,
        notes: interviewNotes,
      });
      await handleUpdateStatus(interviewAppId, 'interview_scheduled');
      setInterviewAppId(null);
      setInterviewDate('');
      setInterviewLink('');
      setInterviewNotes('');
    } finally {
      setIsScheduling(false);
    }
  };
  const [isLoading, setIsLoading] = useState(true);
  const [actionNotice, setActionNotice] = useState('');

  const fetchApplicants = async () => {
    if (!id) return;
    setIsLoading(true);
    const param = statusFilter === 'all' ? undefined : statusFilter;
    const res = await api.getJobApplicants(Number(id), param);
    if (res.job) setJob(res.job);
    if (res.applicants) setApplicants(res.applicants);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchApplicants();
  }, [id, statusFilter]);

  const handleUpdateStatus = async (appId: number, newStatus: string) => {
    const res = await api.updateApplicationStatus(appId, newStatus);
    if (res.success) {
      setActionNotice(`Candidate status updated to ${newStatus.replace('_', ' ')}`);
      fetchApplicants();
      setTimeout(() => setActionNotice(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <Link
              to="/employer/jobs"
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-orange-500 mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Manage Jobs
            </Link>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Applicants for: {job?.title || 'Delivery Opening'}
            </h2>
            <p className="text-xs text-slate-500">
              {job?.city} • {job?.area_locality} • {applicants.length} Total Candidates in Pipeline
            </p>
          </div>
        </div>

        {actionNotice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>{actionNotice}</span>
          </div>
        )}

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2 text-xs">
          {['all', 'applied', 'shortlisted', 'interview_scheduled', 'hired', 'rejected'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize font-bold transition ${
                statusFilter === tab
                  ? 'bg-[#F97316] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Applicants Grid / Cards */}
        {isLoading ? (
          <div className="py-20 text-center text-slate-400">Loading applicants...</div>
        ) : applicants.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
            <p className="text-sm font-bold text-slate-800">No applicants found in this stage.</p>
            <p className="text-xs text-slate-500">
              When delivery riders apply, their verified phone numbers and two-wheeler details appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applicants.map((app) => {
              const candidate = app.user?.candidate_profile;
              return (
                <div
                  key={app.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:border-orange-300 transition space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">
                          {app.user?.name || candidate?.full_name || 'Rider Candidate'}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {candidate?.current_city || 'Mumbai'} • Exp: {candidate?.experience_months ? `${candidate.experience_months} Mos` : 'Fresher'}
                        </p>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                          app.status === 'shortlisted'
                            ? 'bg-emerald-100 text-emerald-800'
                            : app.status === 'hired'
                            ? 'bg-purple-100 text-purple-800'
                            : app.status === 'rejected'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-orange-100 text-orange-900'
                        }`}
                      >
                        {app.status.replace('_', ' ')}
                      </span>
                    </div>

                    {/* Delivery Credentials Badges */}
                    <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Bike className="w-3.5 h-3.5 text-orange-500" />
                        <span className="font-semibold">{candidate?.vehicle_type || 'Motorcycle (Hero Splendor)'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="font-semibold">DL: {candidate?.driving_licence_number || 'Verified'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Calendar className="w-3.5 h-3.5 text-orange-500" />
                        <span>Shift: {candidate?.preferred_shift || 'Day Shift'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <UserCheck className="w-3.5 h-3.5 text-orange-500" />
                        <span>Immediate Joiner</span>
                      </div>
                    </div>

                    {app.cover_note && (
                      <p className="text-xs text-slate-600 italic bg-orange-50/40 p-2.5 rounded-xl border border-orange-200/60">
                        "{app.cover_note}"
                      </p>
                    )}
                  </div>

                  {/* Actions & Direct Connect */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${app.user?.phone}`}
                        className="flex-1 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call {app.user?.phone || 'Candidate'}</span>
                      </a>

                      <a
                        href={`https://wa.me/91${app.user?.phone}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold">
                      <button
                        onClick={() => handleUpdateStatus(app.id, 'shortlisted')}
                        className="py-1.5 rounded-lg border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600"
                      >
                        Shortlist
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(app.id, 'hired')}
                        className="py-1.5 rounded-lg border border-slate-200 hover:bg-purple-50 hover:text-purple-700 text-slate-600"
                      >
                        Mark Hired
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(app.id, 'rejected')}
                        className="py-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-slate-600"
                      >
                        Reject
                      </button>
                    </div>
                    <button
                      onClick={() => setInterviewAppId(app.id)}
                      className="w-full py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 text-[11px] font-bold border border-orange-200 transition"
                    >
                      Schedule Interview
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};
