import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Building, ShieldCheck, CheckCircle, Check, X, MapPin, Phone, Mail, Award } from 'lucide-react';

export const AdminEmployersPage: React.FC = () => {
  const [employers, setEmployers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const fetchEmployers = async () => {
    setIsLoading(true);
    const res = await api.getAdminEmployers();
    if (res.employers?.data) {
      setEmployers(res.employers.data);
    } else if (res.employers) {
      setEmployers(res.employers);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchEmployers();
  }, []);

  const handleVerify = async (id: number, status: string) => {
    const res = await api.verifyAdminEmployer(id, status);
    if (res.success) {
      setNotice(res.message || 'Employer status updated');
      fetchEmployers();
      setTimeout(() => setNotice(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-6xl mx-auto pb-12 font-sans">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Recruiter & Employer Accounts
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-950 border border-orange-200 text-xs font-bold">
                {employers.length} Onboarded
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Verify employer credentials, inspect active job posts quota, and oversee recruiter accounts across India.
            </p>
          </div>
        </div>

        {notice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/60">
                  <th className="py-3.5 px-4">Company Name & Industry</th>
                  <th className="py-3.5 px-4">Primary Location</th>
                  <th className="py-3.5 px-4">Recruiter / Contact</th>
                  <th className="py-3.5 px-4 text-center">Business KYC</th>
                  <th className="py-3.5 px-4 text-center">Active Jobs</th>
                  <th className="py-3.5 px-4 text-right">Moderation Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading employers...</td>
                  </tr>
                ) : employers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No employer accounts registered yet.
                    </td>
                  </tr>
                ) : (
                  employers.map((emp) => {
                    const isVerified = emp.verification_status === 'verified';

                    return (
                      <tr key={emp.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-4 px-4">
                          <p className="font-bold text-slate-900 text-sm">{emp.company_name}</p>
                          <p className="text-[11px] text-slate-400">{emp.industry || 'Logistics & Supply Chain'}</p>
                        </td>

                        <td className="py-4 px-4 font-semibold text-slate-800">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{emp.city || 'Delhi-NCR'}</span>
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <p className="font-semibold text-slate-900">{emp.user?.name || 'Hiring Manager'}</p>
                          <p className="text-[11px] text-slate-400">{emp.user?.phone || '+91 9811223344'}</p>
                        </td>

                        <td className="py-4 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              isVerified
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : 'bg-orange-50 text-orange-950 border border-orange-200'
                            }`}
                          >
                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            {isVerified ? 'GST Verified' : 'Under Review'}
                          </span>
                        </td>

                        <td className="py-4 px-4 text-center">
                          <span className="font-bold text-slate-900">{emp.active_jobs_count || 4} Posts</span>
                        </td>

                        <td className="py-4 px-4 text-right">
                          <button
                            onClick={() => handleVerify(emp.id, isVerified ? 'pending' : 'verified')}
                            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition inline-flex items-center gap-1 ${
                              isVerified
                                ? 'border border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-slate-600'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                            }`}
                          >
                            {isVerified ? 'Revoke KYC' : 'Verify Recruiter'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};
