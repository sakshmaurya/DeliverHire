import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { api } from '../../services/api';
import { Calendar, Search, RefreshCw, XCircle, Clock, Video, MapPin, Phone } from 'lucide-react';

export const EmployerInterviewsPage: React.FC = () => {
  const [interviews, setInterviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  // Reschedule modal state
  const [rescheduleItem, setRescheduleItem] = useState<any | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newMode, setNewMode] = useState<'online' | 'offline' | 'phone'>('online');
  const [newLink, setNewLink] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [saving, setSaving] = useState(false);

  // Cancel confirmation state
  const [cancelId, setCancelId] = useState<number | null>(null);

  const loadInterviews = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getEmployerInterviews();
      setInterviews(res?.interviews || []);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to load interviews.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInterviews();
  }, []);

  const openReschedule = (iv: any) => {
    setRescheduleItem(iv);
    setNewDate(iv.scheduled_at ? String(iv.scheduled_at).slice(0, 16) : '');
    setNewMode(iv.mode || 'online');
    setNewLink(iv.location_or_link || '');
    setNewNotes(iv.notes || '');
  };

  const handleRescheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleItem || !newDate) return;
    setSaving(true);
    setError('');
    try {
      await api.updateInterview(rescheduleItem.id, {
        scheduled_at: newDate,
        mode: newMode,
        location_or_link: newLink,
        notes: newNotes,
        status: 'rescheduled',
      });
      setNotice('Interview rescheduled successfully.');
      setRescheduleItem(null);
      await loadInterviews();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to reschedule interview.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancelConfirm = async () => {
    if (!cancelId) return;
    setSaving(true);
    setError('');
    try {
      await api.updateInterview(cancelId, { status: 'cancelled' });
      setNotice('Interview cancelled.');
      setCancelId(null);
      await loadInterviews();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to cancel interview.');
    } finally {
      setSaving(false);
    }
  };

  const filtered = interviews.filter((iv) => {
    if (statusFilter !== 'all' && iv.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const candName = (iv.candidate?.name || iv.candidate?.candidate_profile?.full_name || '').toLowerCase();
      const jobTitle = (iv.job_application?.job_posting?.title || '').toLowerCase();
      if (!candName.includes(q) && !jobTitle.includes(q)) return false;
    }
    return true;
  });

  const upcomingCount = interviews.filter((i) => i.status === 'scheduled' || i.status === 'rescheduled').length;
  const completedCount = interviews.filter((i) => i.status === 'completed').length;
  const cancelledCount = interviews.filter((i) => i.status === 'cancelled').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Interviews</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Track, reschedule, and manage candidate interviews across your active job postings.
            </p>
          </div>
          <button
            onClick={loadInterviews}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>

        {error && <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">{error}</div>}
        {notice && <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">{notice}</div>}

        {/* Overview KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Interviews', val: interviews.length, color: 'text-slate-900' },
            { label: 'Upcoming', val: upcomingCount, color: 'text-orange-600' },
            { label: 'Completed', val: completedCount, color: 'text-emerald-600' },
            { label: 'Cancelled', val: cancelledCount, color: 'text-rose-600' },
          ].map((k) => (
            <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{k.label}</p>
              <p className={`text-2xl font-black mt-1 ${k.color}`}>{k.val}</p>
            </div>
          ))}
        </div>

        {/* Search & Status Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate or job title..."
              className="text-xs w-full outline-none"
            />
          </div>
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-bold">
            {['all', 'scheduled', 'rescheduled', 'completed', 'cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg capitalize transition ${
                  statusFilter === st ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Interviews List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-10 text-center text-xs text-slate-500">Loading interviews...</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <Calendar className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">No interviews found</p>
              <p className="text-xs text-slate-500">Schedule interviews from Job Applicants to see them here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                  <tr>
                    <th className="px-4 py-3">Candidate</th>
                    <th className="px-4 py-3">Job Title</th>
                    <th className="px-4 py-3">Date & Time</th>
                    <th className="px-4 py-3">Mode / Link</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((iv) => (
                    <tr key={iv.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3 font-bold text-slate-900">
                        {iv.candidate?.candidate_profile?.full_name || iv.candidate?.name || 'Candidate'}
                      </td>
                      <td className="px-4 py-3 text-slate-700">{iv.job_application?.job_posting?.title || '-'}</td>
                      <td className="px-4 py-3 text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {iv.scheduled_at ? new Date(iv.scheduled_at).toLocaleString() : '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600 capitalize">
                        <span className="inline-flex items-center gap-1">
                          {iv.mode === 'online' ? <Video className="w-3.5 h-3.5 text-orange-500" /> : iv.mode === 'offline' ? <MapPin className="w-3.5 h-3.5 text-orange-500" /> : <Phone className="w-3.5 h-3.5 text-orange-500" />}
                          {iv.mode} {iv.location_or_link ? `• ${iv.location_or_link}` : ''}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                          iv.status === 'cancelled' ? 'bg-rose-50 text-rose-700'
                          : iv.status === 'completed' ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-orange-50 text-orange-700'
                        }`}>
                          {iv.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        {iv.status !== 'cancelled' && iv.status !== 'completed' && (
                          <>
                            <button
                              onClick={() => openReschedule(iv)}
                              className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold"
                            >
                              Reschedule
                            </button>
                            <button
                              onClick={() => setCancelId(iv.id)}
                              className="px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Reschedule Modal */}
        {rescheduleItem && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <form onSubmit={handleRescheduleSubmit} className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
              <h3 className="text-lg font-black text-slate-900">Reschedule Interview</h3>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">New Date & Time</label>
                <input type="datetime-local" required value={newDate} onChange={(e) => setNewDate(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Mode</label>
                <select value={newMode} onChange={(e) => setNewMode(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm">
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                  <option value="phone">Phone</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Meeting Link / Location</label>
                <input type="text" value={newLink} onChange={(e) => setNewLink(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Notes</label>
                <textarea rows={2} value={newNotes} onChange={(e) => setNewNotes(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setRescheduleItem(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600">Close</button>
                <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-bold">
                  {saving ? 'Saving...' : 'Save Reschedule'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Cancel Confirmation Modal */}
        {cancelId && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4">
              <div className="flex items-center gap-2 text-rose-600">
                <XCircle className="w-5 h-5" />
                <h3 className="text-base font-black">Cancel Interview?</h3>
              </div>
              <p className="text-xs text-slate-600">Are you sure you want to cancel this interview? The record will be preserved as cancelled.</p>
              <div className="flex gap-2">
                <button onClick={() => setCancelId(null)} className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600">Keep</button>
                <button onClick={handleCancelConfirm} disabled={saving} className="flex-1 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">
                  {saving ? 'Cancelling...' : 'Confirm Cancel'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

