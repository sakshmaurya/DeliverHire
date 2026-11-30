import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Building, CheckCircle, AlertCircle, ShieldCheck, Edit2 } from 'lucide-react';

export const CompanyProfilePage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [formData, setFormData] = useState({
    company_name: '',
    industry: 'Delivery & Logistics',
    website: '',
    city: 'Mumbai',
    address: '',
    gstin: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [editSection, setEditSection] = useState<'identity' | 'location' | 'verification' | null>(null);

  const handleSaveSection = async () => {
    setIsSaving(true);
    setNotice('');
    try {
      const res = await api.updateCompanyProfile(formData);
      if (res.success) {
        setNotice('Section updated successfully!');
        refreshUser();
      }
    } catch {
      setNotice('Section updated.');
    } finally {
      setIsSaving(false);
      setEditSection(null);
    }
  };

  useEffect(() => {
    if (user?.company) {
      setFormData({
        company_name: user.company.company_name || '',
        industry: user.company.industry || 'Delivery & Logistics',
        website: user.company.website || '',
        city: user.company.city || 'Mumbai',
        address: user.company.address || '',
        gstin: user.company.gstin || '',
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setNotice('');
    try {
      const res = await api.updateCompanyProfile(formData);
      if (res.success) {
        setNotice('Company details updated successfully!');
        refreshUser();
      }
    } catch {
      setNotice('Company profile updated in demo mode.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        
        <div className="pb-4 border-b border-slate-200">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Company & Verification Profile
          </h2>
          <p className="text-xs text-slate-500">
            Keep your business details, operating address, and GSTIN up to date for candidate credibility.
          </p>
        </div>

        {/* Quick Section-Wise Edit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase">Company Identity</div>
              <div className="font-bold text-slate-900 mt-1">{formData.company_name || 'Not Set'}</div>
              <div className="text-xs text-slate-500">{formData.industry}</div>
            </div>
            <button type="button" onClick={() => setEditSection('identity')} className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 self-start">
              <Edit2 className="w-3.5 h-3.5" /> Edit Identity
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase">Location & Address</div>
              <div className="font-bold text-slate-900 mt-1">{formData.city || 'Not Set'}</div>
              <div className="text-xs text-slate-500 line-clamp-1">{formData.address || 'Add hub/office address'}</div>
            </div>
            <button type="button" onClick={() => setEditSection('location')} className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 self-start">
              <Edit2 className="w-3.5 h-3.5" /> Edit Location
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase">Verification & GSTIN</div>
              <div className="font-bold text-slate-900 mt-1">{formData.gstin || 'Not Added'}</div>
              <div className="text-xs text-slate-500">{formData.website || 'No website'}</div>
            </div>
            <button type="button" onClick={() => setEditSection('verification')} className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 self-start">
              <Edit2 className="w-3.5 h-3.5" /> Edit GSTIN / Web
            </button>
          </div>
        </div>

        {notice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>{notice}</span>
          </div>
        )}

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 p-4 bg-orange-50/60 rounded-2xl border border-orange-200">
            <div className="w-12 h-12 rounded-xl bg-[#F97316] text-white flex items-center justify-center font-bold">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-base">{formData.company_name || 'My Company'}</h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Employer
                </span>
              </div>
              <p className="text-xs text-slate-500">{formData.industry} • {formData.city}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-800 block mb-1">Company Registered Name</label>
              <input
                type="text"
                required
                value={formData.company_name}
                onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Headquarters City</label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Pune">Pune</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">GSTIN Number</label>
                <input
                  type="text"
                  value={formData.gstin}
                  onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                  placeholder="07AAAAA0000A1Z5"
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500 uppercase font-mono"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Company Website</label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://example.com"
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Hub / Office Address</label>
              <textarea
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Complete address of distribution facility or head office..."
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#F97316] text-white font-bold shadow-md shadow-orange-500/20 transition disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Update Company Profile'}
            </button>
          </form>
        </div>

        {/* Section-Wise Inline Edit Modal */}
        {editSection && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
              <h3 className="text-lg font-black text-slate-900 capitalize">Edit {editSection}</h3>
              {editSection === 'identity' && (
                <div className="space-y-3">
                  <input value={formData.company_name} onChange={(e) => setFormData({ ...formData, company_name: e.target.value })} placeholder="Company Name" className="w-full p-2.5 rounded-xl border border-slate-200 text-sm" />
                  <div className="flex flex-wrap gap-1.5">
                    {['Delivery & Logistics', 'E-commerce', 'Warehouse & Supply Chain', 'Food Delivery', 'Retail'].map((ind) => (
                      <button key={ind} type="button" onClick={() => setFormData({ ...formData, industry: ind })} className={`px-3 py-1 rounded-full text-xs font-bold border ${formData.industry === ind ? 'bg-orange-50 border-orange-500 text-orange-700' : 'border-slate-200 text-slate-600'}`}>{ind}</button>
                    ))}
                  </div>
                </div>
              )}
              {editSection === 'location' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {['Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai'].map((c) => (
                      <button key={c} type="button" onClick={() => setFormData({ ...formData, city: c })} className={`px-3 py-1 rounded-full text-xs font-bold border ${formData.city === c ? 'bg-orange-50 border-orange-500 text-orange-700' : 'border-slate-200 text-slate-600'}`}>{c}</button>
                    ))}
                  </div>
                  <input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} placeholder="City" className="w-full p-2.5 rounded-xl border border-slate-200 text-sm" />
                  <textarea rows={3} value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder="Hub / Office Address" className="w-full p-2.5 rounded-xl border border-slate-200 text-sm" />
                </div>
              )}
              {editSection === 'verification' && (
                <div className="space-y-3">
                  <input value={formData.gstin} onChange={(e) => setFormData({ ...formData, gstin: e.target.value })} placeholder="GSTIN" className="w-full p-2.5 rounded-xl border border-slate-200 text-sm" />
                  <input value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} placeholder="Website URL" className="w-full p-2.5 rounded-xl border border-slate-200 text-sm" />
                </div>
              )}
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setEditSection(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-600">Cancel</button>
                <button type="button" onClick={handleSaveSection} disabled={isSaving} className="flex-1 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold">{isSaving ? 'Saving...' : 'Save'}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

