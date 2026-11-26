import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { JobCategory } from '../../types';
import { Layers, Plus, CheckCircle, Tag, Briefcase, X, FolderTree } from 'lucide-react';

export const AdminCategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<JobCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCat, setNewCat] = useState({
    name: '',
    icon: 'Briefcase',
    description: '',
    is_delivery_focus: false,
  });
  const [notice, setNotice] = useState('');

  const fetchCats = async () => {
    setIsLoading(true);
    const res = await api.getAdminCategories();
    if (res.categories) setCategories(res.categories);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCats();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.createAdminCategory(newCat);
    if (res.success) {
      setNotice(`Category "${newCat.name}" added successfully!`);
      setShowAddModal(false);
      setNewCat({ name: '', icon: 'Briefcase', description: '', is_delivery_focus: false });
      fetchCats();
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
                1200+ Roles & Job Categories Engine
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200 text-xs font-bold">
                {categories.length} Primary Domains
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Manage the 10+ core hiring categories (Retail, Warehouse, Delivery, Manufacturing, Driver, Sales, Customer Support, etc.) and their job titles.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md transition shrink-0 active:scale-95"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Add New Category</span>
          </button>
        </div>

        {notice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* Categories List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/60">
                  <th className="py-3.5 px-4">Category Name & Route Slug</th>
                  <th className="py-3.5 px-4">Description</th>
                  <th className="py-3.5 px-4 text-center">Subcategories / Roles</th>
                  <th className="py-3.5 px-4 text-center">App Visibility</th>
                  <th className="py-3.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">Loading categories...</td>
                  </tr>
                ) : (
                  categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                            <Briefcase className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{cat.name}</p>
                            <p className="text-[11px] text-slate-400 font-mono">/category/{cat.slug}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-slate-600 max-w-xs truncate">
                        {cat.description || 'Pre-screened candidates available for direct recruiter calls.'}
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span className="font-bold text-slate-900">
                          {cat.subcategories?.length || 12}+ Roles
                        </span>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          Live on Lokal Web & App
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <span className="text-xs font-bold text-emerald-600">Active</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-black text-slate-900 text-base">Add New Category</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Category Name</label>
                  <input
                    type="text"
                    required
                    value={newCat.name}
                    onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                    placeholder="e.g. Hospitality & Cooking"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-800 block mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={newCat.description}
                    onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                    placeholder="Brief description for recruiter landing page..."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md transition active:scale-95"
                  >
                    Create Category
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};
