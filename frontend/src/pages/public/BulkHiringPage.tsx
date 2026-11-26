import React, { useState } from 'react';
import { api } from '../../services/api';
import { Truck, Users, Clock, ShieldCheck, CheckCircle, ArrowRight, Building } from 'lucide-react';

export const BulkHiringPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    company_name: '',
    email: '',
    phone: '',
    city: 'Delhi-NCR',
    hiring_volume: 50,
    message: 'Need urgent bulk delivery riders with two wheeler and driving licence.'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await api.submitEnquiry({
      ...formData,
      enquiry_type: 'bulk_hiring',
    });
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50/60 via-white to-white py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
                Enterprise Mass Recruitment
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Hire <span className="gradient-blue-text">50 to 500+ Delivery Riders</span> in Under 7 Days.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Custom localized recruitment drives for instant grocery dark stores, e-commerce festive surges, and food delivery networks across Delhi-NCR, Bengaluru, Mumbai, and tier-2 hubs.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-3.5 bg-orange-50/50 rounded-2xl border border-orange-200">
                  <p className="text-xl font-black text-orange-500">7 Days</p>
                  <p className="text-xs text-slate-500 font-medium">Average Deployment SLA</p>
                </div>
                <div className="p-3.5 bg-orange-50/50 rounded-2xl border border-orange-200">
                  <p className="text-xl font-black text-slate-900">92%</p>
                  <p className="text-xs text-slate-500 font-medium">Candidate Show-Up Rate</p>
                </div>
                <div className="p-3.5 bg-orange-50/50 rounded-2xl border border-orange-200 col-span-2 sm:col-span-1">
                  <p className="text-xl font-black text-slate-900">Dedicated</p>
                  <p className="text-xs text-slate-500 font-medium">Recruitment Drive Lead</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl shadow-orange-500/10 space-y-5">
                <div>
                  <h3 className="font-black text-slate-900 text-lg">Request Bulk Hiring Quote</h3>
                  <p className="text-xs text-slate-500">Our Enterprise Fleet Director will call you in 2 hours</p>
                </div>

                {submitted ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h4 className="font-bold text-slate-900 text-base">Inquiry Received!</h4>
                    <p className="text-xs text-slate-600">
                      Our Enterprise Fleet Specialist is reviewing your rider requirements and will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-800 block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        placeholder="e.g. Vikram Sharma"
                        className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-orange-500 bg-slate-50"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-800 block mb-1">Company / Brand Name</label>
                      <input
                        type="text"
                        required
                        value={formData.company_name}
                        onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                        placeholder="e.g. QuickExpress Logistics Pvt Ltd"
                        className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-orange-500 bg-slate-50"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-bold text-slate-800 block mb-1">Work Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="vikram@quickexpress.com"
                          className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-orange-500 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-800 block mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="9811223344"
                          className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-orange-500 bg-slate-50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-bold text-slate-800 block mb-1">Primary City</label>
                        <select
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-orange-500 bg-slate-50"
                        >
                          <option value="Delhi-NCR">Delhi-NCR</option>
                          <option value="Bengaluru">Bengaluru</option>
                          <option value="Mumbai">Mumbai</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Pune">Pune</option>
                          <option value="Multi-City">Multi-City Nationwide</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-bold text-slate-800 block mb-1">Riders Needed</label>
                        <select
                          value={formData.hiring_volume}
                          onChange={(e) => setFormData({ ...formData, hiring_volume: Number(e.target.value) })}
                          className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-orange-500 bg-slate-50"
                        >
                          <option value={25}>25 - 50 Riders</option>
                          <option value={100}>50 - 150 Riders</option>
                          <option value={250}>150 - 300 Riders</option>
                          <option value={500}>300+ Mega Fleet</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-[#F97316] hover:bg-[#F97316] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition disabled:opacity-50"
                    >
                      {isSubmitting ? 'Submitting...' : 'Request Dedicated Bulk SLA'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLA Guarantees */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
            <Users className="w-8 h-8 text-orange-500 mb-3" />
            <h3 className="font-bold text-slate-900 text-sm mb-1">Physical Walk-in Hiring Drives</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We organize on-ground recruitment drives at your hub or warehouse with hundreds of local pre-screened riders.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
            <ShieldCheck className="w-8 h-8 text-orange-500 mb-3" />
            <h3 className="font-bold text-slate-900 text-sm mb-1">Bulk Document & RC Verification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every rider's Aadhaar, PAN, DL, and two-wheeler RC are verified before they arrive for induction.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
            <Clock className="w-8 h-8 text-orange-500 mb-3" />
            <h3 className="font-bold text-slate-900 text-sm mb-1">Fast Replacement Guarantee</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Zero-cost replacement within 15 days if any rider drops out during peak operational ramp-up.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

