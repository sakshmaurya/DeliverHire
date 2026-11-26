import React, { useState } from 'react';
import { api } from '../../services/api';
import { Mail, Phone, MapPin, CheckCircle, MessageSquare } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    company_name: '',
    city: 'Delhi-NCR',
    enquiry_type: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await api.submitEnquiry(formData);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Contact DeliverHire
          </h1>
          <p className="text-slate-600 text-xs sm:text-base">
            Have questions about employer pricing, bulk hiring, or verified candidate access? Our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="font-bold text-slate-900 text-base">DeliverHire Support & Offices</h3>
              
              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Recruiter Support Line</p>
                    <p>+91 80 4718 1234</p>
                    <p className="text-[11px] text-slate-400">Monday - Saturday (9:00 AM - 8:00 PM IST)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Email Inquiries</p>
                    <p>support@getlokalapp.com</p>
                    <p>enterprise@getlokalapp.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Registered Address</p>
                    <p>1501, 19th Main Rd, Sector 1, HSR Layout, Bangalore, 560102</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="font-bold text-slate-900 text-base">Send Us a Message</h3>

              {submitted ? (
                <div className="p-8 text-center space-y-3">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-slate-900 text-base">Message Sent Successfully</h4>
                  <p className="text-xs text-slate-600">
                    Thank you for reaching out. One of our recruitment specialists will get back to you within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-slate-800 block mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                        placeholder="e.g. Vikram Sharma"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-800 block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                        placeholder="9811223344"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-slate-800 block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                        placeholder="vikram@company.com"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-800 block mb-1">Company Name</label>
                      <input
                        type="text"
                        value={formData.company_name}
                        onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                        placeholder="Quick Logistics Pvt Ltd"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-800 block mb-1">Inquiry Type</label>
                    <select
                      value={formData.enquiry_type}
                      onChange={(e) => setFormData({ ...formData, enquiry_type: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="enterprise_sales">Enterprise Fleet Recruitment</option>
                      <option value="bulk_hiring">Bulk Hiring (50+ Riders)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-slate-800 block mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-orange-500"
                      placeholder="Tell us about your fleet requirements, city, or question..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

