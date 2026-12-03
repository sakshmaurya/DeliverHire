import React from 'react';

export const TermsPage: React.FC = () => (
  <div className="bg-white min-h-screen py-16">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-black text-slate-900">Terms & Conditions</h1>
      <p className="text-slate-500">Last updated: November 2026</p>
      <h3 className="text-base font-bold text-slate-900 pt-4">1. Acceptance of Terms</h3>
      <p>By accessing or using DeliverHire ("Platform"), you agree to be bound by these Terms of Service. If you are registering on behalf of a business or fleet, you represent that you have authority to bind that entity.</p>
      <h3 className="text-base font-bold text-slate-900 pt-4">2. Employer Obligations</h3>
      <p>Employers agree to provide accurate job details regarding wages, fuel allowance, shifts, and requirements. Misleading salary claims, charging fees to candidates, or fraudulent recruitment is strictly prohibited and results in immediate account suspension.</p>
      <h3 className="text-base font-bold text-slate-900 pt-4">3. Candidate Rights</h3>
      <p>DeliverHire is 100% free for delivery riders. Candidates agree to provide truthful vehicle and licence details.</p>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <div className="bg-white min-h-screen py-16">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-black text-slate-900">Privacy Policy</h1>
      <p className="text-slate-500">Last updated: November 2026</p>
      <h3 className="text-base font-bold text-slate-900 pt-4">1. Data We Collect</h3>
      <p>DeliverHire collects phone numbers, names, vehicle ownership status, and driving licence verification details solely to connect candidates with relevant local delivery employers.</p>
      <h3 className="text-base font-bold text-slate-900 pt-4">2. How Data is Shared</h3>
      <p>Candidate contact details are unlocked only by verified business employers on DeliverHire for the express purpose of recruitment.</p>
    </div>
  </div>
);

export const RefundPolicyPage: React.FC = () => (
  <div className="bg-white min-h-screen py-16">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-black text-slate-900">Refund & Cancellation Policy</h1>
      <p className="text-slate-500">Last updated: November 2026</p>
      <h3 className="text-base font-bold text-slate-900 pt-4">1. Subscription Credits</h3>
      <p>Employer subscription plans provide instant access to candidate contacts and top featured placements. If an employer experiences technical failure where jobs cannot be posted, credits are extended or refunded upon review within 7 working days.</p>
      <h3 className="text-base font-bold text-slate-900 pt-4">2. Cancellation</h3>
      <p>Subscriptions do not auto-renew without authorization. You may request cancellation by emailing billing@deliverhire.com.</p>
    </div>
  </div>
);

