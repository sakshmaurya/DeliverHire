import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { JobPosting } from '../../types';
import { 
  PlusCircle, 
  Users, 
  Eye, 
  PauseCircle, 
  PlayCircle, 
  Trash2, 
  ExternalLink,
  Edit,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export const ManageJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchJobs = async () => {
    setIsLoading(true);
    const paramStatus = statusFilter === 'all' ? undefined : statusFilter;
    const res = await api.getEmployerJobs(paramStatus);
    if (res.data) {
      setJobs(res.data);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, [statusFilter]);

  const handleToggleStatus = async (jobId: number, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    const res = await api.toggleJobStatus(jobId, newStatus);
    if (res.success) {
      setMessage(`Job marked as ${newStatus}`);
      fetchJobs();
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleDelete = async (jobId: number) => {
    if (!window.confirm('Are you sure you want to delete this job listing?')) return;
    const res = await api.deleteJob(jobId);
    if (res.success) {
      setMessage('Job deleted successfully');
      fetchJobs();
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Manage Job Postings
            </h2>
            <p className="text-xs text-slate-500">
              Track your active listings, view real-time candidate phone calls & applicants, and manage vacancies.
            </p>
          </div>

          <Link
            to="/employer/jobs/create"
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md transition shrink-0 active:scale-95"
          >
            <PlusCircle className="w-4 h-4 text-white" />
            <span>Post a Job</span>
          </Link>
        </div>

        {message && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>{message}</span>
          </div>
        )}

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs">
          {['all', 'active', 'paused', 'draft'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize font-bold transition ${
                statusFilter === tab
                  ? 'bg-[#241a85] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab === 'all' ? 'All Jobs' : tab}
            </button>
          ))}
        </div>

        {/* Jobs Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                  <th className="py-3.5 px-4">Job Title & City</th>
                  <th className="py-3.5 px-4">Vacancies & Salary</th>
                  <th className="py-3.5 px-4">Two Wheeler / Shift</th>
                  <th className="py-3.5 px-4 text-center">Applicants</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading jobs...</td>
                  </tr>
                ) : jobs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No jobs found in this category. Post a job to start receiving candidates!
                    </td>
                  </tr>
                ) : (
                  jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-50/80">
                      <td className="py-4 px-4">
                        <Link
                          to={`/employer/jobs/${job.id}/applicants`}
                          className="font-bold text-slate-900 text-sm hover:text-orange-500 transition block"
                        >
                          {job.title}
                        </Link>
                        <p className="text-[11px] text-slate-500">{job.city} • {job.area_locality}</p>
                      </td>

                      <td className="py-4 px-4">
                        <p className="font-bold text-slate-800">{job.vacancies} Openings</p>
                        <p className="text-orange-500 font-semibold text-[11px]">
                          ₹{job.min_salary.toLocaleString()} - ₹{job.max_salary.toLocaleString()}/mo
                        </p>
                      </td>

                      <td className="py-4 px-4">
                        <p className="font-medium text-slate-700">
                          {job.two_wheeler_required ? '🛵 Bike Required' : '🚲 No Bike'}
                        </p>
                        <p className="text-[11px] text-slate-400">{job.shift_type}</p>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <Link
                          to={`/employer/jobs/${job.id}/applicants`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 text-orange-600 font-bold hover:bg-orange-100 transition"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>{job.applications_count || 0} Candidates</span>
                        </Link>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                            job.status === 'active'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : job.status === 'paused'
                              ? 'bg-orange-50 text-orange-900 border border-orange-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {job.status}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleToggleStatus(job.id, job.status)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                            title={job.status === 'active' ? 'Pause Job' : 'Activate Job'}
                          >
                            {job.status === 'active' ? (
                              <PauseCircle className="w-4 h-4 text-orange-500" />
                            ) : (
                              <PlayCircle className="w-4 h-4 text-emerald-600" />
                            )}
                          </button>

                          <Link
                            to={`/jobs/${job.id}`}
                            target="_blank"
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                            title="View Public Page"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>

                          <button
                            onClick={() => handleDelete(job.id)}
                            className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                            title="Delete Job"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

