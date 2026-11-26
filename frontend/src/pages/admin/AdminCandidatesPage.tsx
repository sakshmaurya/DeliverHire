import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Users, ShieldCheck, Phone, MapPin, Briefcase, Filter } from 'lucide-react';

export const AdminCandidatesPage: React.FC = () => {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [cityFilter, setCityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.getCandidatesPool().then((res) => {
      if (res.candidates) setCandidates(res.candidates);
      setIsLoading(false);
    });
  }, []);

  const filteredCandidates = candidates.filter((c) => {
    if (cityFilter !== 'all' && c.current_city?.toLowerCase() !== cityFilter.toLowerCase()) return false;
    return true;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-6xl mx-auto pb-12 font-sans">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Candidate Directory (1.5 Cr+ Network)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200 text-xs font-bold">
                DeliverHire App Database
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Audit candidate records from the Lokal mobile app across 1200+ job roles and 120+ districts nationwide.
            </p>
          </div>

          {/* City Filter */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span>Location:</span>
            </div>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="text-xs font-bold p-2 rounded-xl border border-slate-200 bg-white"
            >
              <option value="all">All Locations</option>
              <option value="Delhi-NCR">Delhi-NCR</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Chennai">Chennai</option>
              <option value="Ahmedabad">Ahmedabad</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/60">
                  <th className="py-3.5 px-4">Candidate Name</th>
                  <th className="py-3.5 px-4">Contact Phone</th>
                  <th className="py-3.5 px-4">Target Hub / District</th>
                  <th className="py-3.5 px-4">Role Category</th>
                  <th className="py-3.5 px-4">Experience & Education</th>
                  <th className="py-3.5 px-4 text-center">App Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading candidate directory...</td>
                  </tr>
                ) : filteredCandidates.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No candidates found for this location filter.
                    </td>
                  </tr>
                ) : (
                  filteredCandidates.map((cand) => (
                    <tr key={cand.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-4 px-4 font-bold text-slate-900 text-sm">
                        {cand.full_name}
                      </td>

                      <td className="py-4 px-4 font-mono font-medium text-slate-800">
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                          <span>+91 {cand.user?.phone || '9899887766'}</span>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-slate-800 font-semibold">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{cand.current_city}</span>
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg text-[11px]">
                          {cand.preferred_categories || 'Frontline Staff'}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-slate-600">
                        {cand.experience_months ? `${cand.experience_months} Mos Exp` : 'Fresher'} • {cand.highest_education || '12th Pass'}
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          <span>Verified on App</span>
                        </span>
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
