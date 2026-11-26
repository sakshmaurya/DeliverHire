import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { FAQ, Testimonial, ContactEnquiry } from '../../types';
import { MessageSquare, HelpCircle, CheckCircle, Plus, Trash2 } from 'lucide-react';

export const AdminFaqTestimonialsPage: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [notice, setNotice] = useState('');
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [newFaq, setNewFaq] = useState({ category: 'employer', question: '', answer: '' });

  const loadData = async () => {
    const [faqRes, enqRes] = await Promise.all([
      api.getFaqs(),
      api.getAdminEnquiries(),
    ]);
    if (faqRes.faqs) setFaqs(faqRes.faqs);
    if (enqRes.enquiries?.data) setEnquiries(enqRes.enquiries.data);
    else if (enqRes.enquiries) setEnquiries(enqRes.enquiries);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.submitEnquiry({ ...newFaq, full_name: 'Admin', email: 'admin@lokaljobs.com', phone: '0000', message: 'Faq' });
    setNotice('FAQ item added.');
    setShowFaqModal(false);
    setNewFaq({ category: 'employer', question: '', answer: '' });
    loadData();
    setTimeout(() => setNotice(''), 3000);
  };

  const handleUpdateEnquiry = async (id: number, status: string) => {
    const res = await api.updateAdminEnquiryStatus(id, status);
    if (res.success) {
      setNotice(`Inquiry marked as ${status}`);
      loadData();
      setTimeout(() => setNotice(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="pb-4 border-b border-slate-200">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Customer Inquiries & Help Content
          </h2>
          <p className="text-xs text-slate-500">
            Respond to bulk hiring enterprise inquiries and manage public FAQs.
          </p>
        </div>

        {notice && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>{notice}</span>
          </div>
        )}

        {/* Inquiries Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-orange-500" />
            Recent Enterprise & Bulk Hiring Leads
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-3">Lead Name</th>
                  <th className="py-3 px-3">Company & City</th>
                  <th className="py-3 px-3">Type & Volume</th>
                  <th className="py-3 px-3">Message</th>
                  <th className="py-3 px-3 text-right">Status Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-400">
                      No customer inquiries pending.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-3">
                        <p className="font-bold text-slate-900">{enq.full_name}</p>
                        <p className="text-[11px] text-slate-400">{enq.phone} • {enq.email}</p>
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-semibold text-slate-800">{enq.company_name || 'Individual'}</p>
                        <p className="text-[11px] text-slate-400">{enq.city || 'Delhi-NCR'}</p>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="capitalize font-bold text-orange-500">
                          {enq.enquiry_type.replace('_', ' ')}
                        </span>
                        {enq.hiring_volume && (
                          <p className="text-[11px] text-slate-500">{enq.hiring_volume} Candidates</p>
                        )}
                      </td>
                      <td className="py-3.5 px-3 max-w-xs truncate text-slate-600">
                        {enq.message}
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleUpdateEnquiry(enq.id, 'contacted')}
                            className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-[11px] font-bold"
                          >
                            Contacted
                          </button>
                          <button
                            onClick={() => handleUpdateEnquiry(enq.id, 'resolved')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-[11px] font-bold"
                          >
                            Resolve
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

        {/* FAQs List */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-orange-500" />
              Public FAQs ({faqs.length} Total)
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{faq.question}</span>
                  <span className="text-[10px] font-bold capitalize text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                    {faq.category}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

