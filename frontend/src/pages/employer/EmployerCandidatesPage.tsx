import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { CandidateProfile } from '../../types';
import { 
  Users, 
  MapPin, 
  Bike, 
  ShieldCheck, 
  PhoneCall, 
  MessageSquare, 
  Search, 
  Filter 
} from 'lucide-react';

export const EmployerCandidatesPage: React.FC = () => {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [city, setCity] = useState('Mumbai');
  const [bikeOnly, setBikeOnly] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCandidates = async () => {
    setIsLoading(true);
    const res = await api.getCandidatesPool({
      city,
      has_bike: bikeOnly ? true : undefined,
    });
    if (res.candidates) setCandidates(res.candidates);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCandidates();
  }, [city, bikeOnly]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Verified Candidate Talent Pool
            </h2>
            <p className="text-xs text-slate-500">
              Browse pre-screened talent ready to join immediately in your operational clusters.
            </p>
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-3">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
            >
              <option value="Mumbai">Mumbai, Maharashtra</option>
              <option value="All India">All India</option>
              <option value="Bengaluru">Bengaluru, Karnataka</option>
              <option value="Delhi-NCR">Delhi NCR</option>
              <option value="Hyderabad">Hyderabad, Telangana</option>
              <option value="Pune">Pune, Maharashtra</option>
              <option value="Chennai">Chennai, Tamil Nadu</option>
              <option value="Ahmedabad">Ahmedabad, Gujarat</option>
              <option value="Kolkata">Kolkata, West Bengal</option>
            </select>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={bikeOnly}
                onChange={(e) => setBikeOnly(e.target.checked)}
                className="rounded text-orange-500"
              />
              <span>Bike Owned Only</span>
            </label>
          </div>
        </div>

        {/* Candidate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((cand) => (
            <div
              key={cand.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:border-orange-300 transition space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-xs">
                      {cand.full_name?.charAt(0) || 'R'}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{cand.full_name}</h4>
                      <p className="text-[11px] text-slate-400">{cand.current_city}</p>
                    </div>
                  </div>
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                    DL Verified
                  </span>
                </div>

                <div className="space-y-1.5 text-xs bg-slate-50 p-3 rounded-2xl text-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Two-Wheeler:</span>
                    <span className="font-bold text-slate-800">Motorcycle / Scooter</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Experience:</span>
                    <span className="font-bold text-slate-800">{cand.experience_months || 12} Months</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Preferred Shift:</span>
                    <span className="font-bold text-slate-800">{cand.preferred_shift || 'Day Shift'}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                <a
                  href={`tel:${cand.user?.phone || '9811223344'}`}
                  className="flex-1 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] text-white font-bold text-xs transition flex items-center justify-center gap-1"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Rider</span>
                </a>
                <a
                  href={`https://wa.me/91${cand.user?.phone || '9811223344'}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition"
                  title="WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
};

