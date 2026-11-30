import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { api } from '../../services/api';
import {
  FileCheck,
  MapPin,
  CreditCard,
  Bell,
  BarChart3,
  ShieldCheck,
  Settings,
  Download,
  Send,
  Search,
} from 'lucide-react';

type SectionKey =
  | 'applications'
  | 'locations'
  | 'subscriptions'
  | 'notifications'
  | 'reports'
  | 'auditLogs'
  | 'settings';

export const AdminSectionPage: React.FC<{ section: SectionKey }> = ({ section }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Applications
  const [apps, setApps] = useState<any[]>([]);
  const [appSearch, setAppSearch] = useState('');
  const [appStatus, setAppStatus] = useState('');

  // Locations
  const [locations, setLocations] = useState<any[]>([]);

  // Subscriptions
  const [subs, setSubs] = useState<any[]>([]);
  const [subStatus, setSubStatus] = useState('');

  // Notifications
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifTarget, setNotifTarget] = useState<'candidate' | 'employer' | 'both'>('both');

  // Reports
  const [reports, setReports] = useState<any>(null);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Audit Logs
  const [logs, setLogs] = useState<any[]>([]);

  const loadSection = async () => {
    setLoading(true);
    setError('');
    try {
      if (section === 'applications') {
        const res = await api.getAdminApplications({ search: appSearch || undefined, status: appStatus || undefined });
        setApps(res?.applications?.data || []);
      } else if (section === 'locations') {
        const res = await api.getLocations();
        setLocations(res?.locations || []);
      } else if (section === 'subscriptions') {
        const res = await api.getAdminSubscriptions({ status: subStatus || undefined });
        setSubs(res?.subscriptions?.data || []);
      } else if (section === 'reports') {
        const res = await api.getAdminReports({ from: fromDate || undefined, to: toDate || undefined });
        setReports(res?.reports || null);
      } else if (section === 'auditLogs') {
        const res = await api.getAdminAuditLogs();
        setLogs(res?.audit_logs?.data || []);
      }
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to load data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (section !== 'notifications' && section !== 'settings') {
      loadSection();
    }
  }, [section, appStatus, subStatus]);

  const handleSendAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle.trim() || !notifMessage.trim()) return;
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const res = await api.sendAdminNotification({
        title: notifTitle.trim(),
        message: notifMessage.trim(),
        target: notifTarget,
      });
      setNotice(`Announcement queued for ${res?.recipients_notified ?? 0} users.`);
      setNotifTitle('');
      setNotifMessage('');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to send announcement.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCsv = () => {
    const base = (import.meta as any).env?.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1';
    const params = new URLSearchParams({ export: 'csv' });
    if (fromDate) params.set('from', fromDate);
    if (toDate) params.set('to', toDate);
    window.open(`${base}/admin/reports?${params.toString()}`, '_blank');
  };

  const titles: Record<SectionKey, { title: string; sub: string; icon: any }> = {
    applications: { title: 'Applications Management', sub: 'Search and filter candidate applications across all jobs.', icon: FileCheck },
    locations: { title: 'Locations Management', sub: 'India-wide States & Cities (Mumbai initial default preserved).', icon: MapPin },
    subscriptions: { title: 'Employer Subscriptions', sub: 'Active & expired plans, remaining job credits, and renewals.', icon: CreditCard },
    notifications: { title: 'Notifications & Announcements', sub: 'Send targeted announcements to Candidates, Employers, or Both.', icon: Bell },
    reports: { title: 'Reports & Analytics', sub: 'Real database metrics with date range filters and CSV export.', icon: BarChart3 },
    auditLogs: { title: 'Audit Logs', sub: 'Super Admin view of all sensitive administrative actions.', icon: ShieldCheck },
    settings: { title: 'Admin Settings & Roles', sub: 'Granular Admin RBAC matrix & system configuration.', icon: Settings },
  };

  const meta = titles[section];
  const Icon = meta.icon;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#F97316]">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{meta.title}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{meta.sub}</p>
            </div>
          </div>
        </div>

        {error && <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">{error}</div>}
        {notice && <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">{notice}</div>}

        {section === 'applications' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && loadSection()}
                  placeholder="Search candidate or job title..."
                  className="text-xs w-full outline-none"
                />
              </div>
              <select value={appStatus} onChange={(e) => setAppStatus(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold">
                <option value="">All Statuses</option>
                <option value="applied">Applied</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="interview_scheduled">Interview Scheduled</option>
                <option value="hired">Hired</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                  <tr>
                    <th className="px-4 py-3">Candidate</th>
                    <th className="px-4 py-3">Job Title</th>
                    <th className="px-4 py-3">Company</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {apps.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">{loading ? 'Loading...' : 'No applications found.'}</td></tr>
                  ) : apps.map((a) => (
                    <tr key={a.id}>
                      <td className="px-4 py-3 font-bold text-slate-900">{a.user?.name || 'Candidate'}</td>
                      <td className="px-4 py-3">{a.job_posting?.title || '-'}</td>
                      <td className="px-4 py-3">{a.job_posting?.company?.company_name || '-'}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 font-bold capitalize">{a.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === 'locations' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr><th className="px-4 py-3">City / Region</th><th className="px-4 py-3">State</th><th className="px-4 py-3">Active Jobs</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {locations.length === 0 ? (
                  <tr><td colSpan={3} className="px-4 py-8 text-center text-slate-400">{loading ? 'Loading...' : 'No locations found.'}</td></tr>
                ) : locations.map((loc, i) => (
                  <tr key={i}><td className="px-4 py-3 font-bold">{loc.name}</td><td className="px-4 py-3">{loc.state}</td><td className="px-4 py-3">{loc.active_jobs ?? 0}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === 'subscriptions' && (
          <div className="space-y-4">
            <select value={subStatus} onChange={(e) => setSubStatus(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold">
              <option value="">All Subscriptions</option>
              <option value="active">Active</option>
              <option value="expired">Expired</option>
            </select>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                  <tr><th className="px-4 py-3">Company</th><th className="px-4 py-3">Plan</th><th className="px-4 py-3">Credits Left</th><th className="px-4 py-3">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subs.length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">{loading ? 'Loading...' : 'No subscriptions found.'}</td></tr>
                  ) : subs.map((s) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-bold">{s.user?.company?.company_name || s.user?.name || '-'}</td>
                      <td className="px-4 py-3">{s.pricing_plan?.name || '-'}</td>
                      <td className="px-4 py-3">{s.job_posts_remaining ?? 0}</td>
                      <td className="px-4 py-3 capitalize font-bold">{s.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === 'notifications' && (
          <form onSubmit={handleSendAnnouncement} className="bg-white rounded-2xl border border-slate-200 p-6 max-w-xl space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Target Audience</label>
              <select value={notifTarget} onChange={(e) => setNotifTarget(e.target.value as any)} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm">
                <option value="both">Both (Candidates & Employers)</option>
                <option value="candidate">Candidates Only</option>
                <option value="employer">Employers Only</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
              <input required value={notifTitle} onChange={(e) => setNotifTitle(e.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm" placeholder="Announcement title" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
              <textarea required rows={3} value={notifMessage} onChange={(e) => setNotifMessage(e.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm" placeholder="Write announcement..." />
            </div>
            <button type="submit" disabled={loading} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-bold">
              <Send className="w-4 h-4" />
              {loading ? 'Sending...' : 'Send Announcement'}
            </button>
          </form>
        )}

        {section === 'reports' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs" />
              <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs" />
              <button onClick={loadSection} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">Apply Filter</button>
              <button onClick={handleExportCsv} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold">
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
            {reports && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Candidates', val: reports.candidates_registered },
                  { label: 'Employers', val: reports.employers_registered },
                  { label: 'Jobs Posted', val: reports.jobs_posted },
                  { label: 'Active Jobs', val: reports.jobs_active },
                  { label: 'Applications', val: reports.applications_total },
                  { label: 'Hired', val: reports.hired_total },
                  { label: 'Verified Revenue', val: `₹${reports.verified_revenue}` },
                ].map((m) => (
                  <div key={m.label} className="bg-white rounded-2xl border border-slate-200 p-4">
                    <p className="text-[11px] font-bold uppercase text-slate-400">{m.label}</p>
                    <p className="text-2xl font-black text-slate-900 mt-1">{m.val}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {section === 'auditLogs' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                <tr><th className="px-4 py-3">Admin</th><th className="px-4 py-3">Action</th><th className="px-4 py-3">Target</th><th className="px-4 py-3">Time</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.length === 0 ? (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">{loading ? 'Loading...' : 'No audit logs yet.'}</td></tr>
                ) : logs.map((l) => (
                  <tr key={l.id}>
                    <td className="px-4 py-3 font-bold">{l.admin?.name || `Admin #${l.admin_id}`}</td>
                    <td className="px-4 py-3 font-mono text-orange-700">{l.action}</td>
                    <td className="px-4 py-3">{l.target_type} #{l.target_id ?? '-'}</td>
                    <td className="px-4 py-3 text-slate-500">{new Date(l.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === 'settings' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="text-sm font-black text-slate-900">Granular Admin Roles & Permissions Matrix</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                { role: 'Super Admin', perms: 'Full access (*) including Audit Logs & Settings' },
                { role: 'Job Moderator', perms: 'Jobs, Job Verification, Applications, Categories' },
                { role: 'Employer Verifier', perms: 'Employer Verification & Candidate Pool' },
                { role: 'Finance Admin', perms: 'Pricing, Subscriptions, Orders & Reports' },
                { role: 'Support Admin', perms: 'Enquiries, FAQs & Announcements' },
              ].map((r) => (
                <div key={r.role} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="font-black text-slate-900">{r.role}</p>
                  <p className="text-slate-600 mt-1">{r.perms}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
