import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { RoleSelectionModal, RoleModalType } from '../../components/common/RoleSelectionModal';
import { AppRedirectModal } from '../../components/common/AppRedirectModal';

interface CategoryData {
  slug: string;
  name: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const CATEGORIES_DATA: Record<string, CategoryData> = {
  'security-housekeeping': {
    slug: 'security-housekeeping',
    name: 'Security & Housekeeping',
    title: 'Hire Security Guards & Housekeeping Staff in 24 Hours',
    description: 'Hire security guards, housekeeping staff and facility workers faster with verified candidates from DeliverHire.',
    image: '/assets/lokal/categories/security-housekeeping.webp',
    alt: 'Security Guard and Housekeeping Staff'
  },
  'manufacturing-factory': {
    slug: 'manufacturing-factory',
    name: 'Manufacturing & Factory',
    title: 'Hire Factory Workers & Machine Operators in 24 Hours',
    description: 'Hire factory workers, machine operators and manufacturing staff faster with verified candidates from DeliverHire.',
    image: '/assets/lokal/categories/manufacturing-factory.webp',
    alt: 'Manufacturing and Factory Worker'
  },
  'retail-store-operations': {
    slug: 'retail-store-operations',
    name: 'Retail & Store Operations',
    title: 'Hire Retail & Store Staff in 24 Hours',
    description: 'Hire retail staff, store executives and showroom sales associates faster with verified candidates from DeliverHire.',
    image: '/assets/lokal/categories/retail-store-operations.webp',
    alt: 'Retail and Store Operations Staff'
  },
  'delivery-logistics': {
    slug: 'delivery-logistics',
    name: 'Delivery & Logistics',
    title: 'Hire Delivery & Logistics Staff in 24 Hours',
    description: 'Hire delivery boys, bikers and logistics staff faster with AI-screened candidates from DeliverHire.',
    image: '/assets/lokal/categories/delivery-logistics.webp',
    alt: 'Delivery and Logistics Staff'
  },
  'warehouse-supply-chain': {
    slug: 'warehouse-supply-chain',
    name: 'Warehouse & Supply Chain',
    title: 'Hire Warehouse & Supply Chain Staff in 24 Hours',
    description: 'Roles focused on inventory, sorting, packing and warehouse management.',
    image: '/assets/lokal/categories/warehouse-supply-chain.webp',
    alt: 'Warehouse and Supply Chain Staff'
  },
  'driver-transport': {
    slug: 'driver-transport',
    name: 'Driver & Transport',
    title: 'Hire Drivers & Transport Staff in 24 Hours',
    description: 'Hire delivery drivers, commercial vehicle drivers and transport staff faster with verified candidates from DeliverHire.',
    image: '/assets/lokal/categories/driver-transport.webp',
    alt: 'Driver and Transport Staff'
  },
  'sales-business-development': {
    slug: 'sales-business-development',
    name: 'Sales & Business Development',
    title: 'Hire Sales Executives & Business Development Staff in 24 Hours',
    description: 'Hire sales executives, field sales staff and business development associates faster with verified candidates from DeliverHire.',
    image: '/assets/lokal/categories/sales-business-development.webp',
    alt: 'Sales and Business Development Staff'
  },
  'customer-support-bpo': {
    slug: 'customer-support-bpo',
    name: 'Customer Support & BPO',
    title: 'Hire Customer Support & BPO Executives in 24 Hours',
    description: 'Hire telecallers, customer support executives and BPO staff faster with AI-screened candidates from DeliverHire.',
    image: '/assets/lokal/categories/customer-support-bpo.webp',
    alt: 'Customer Support and BPO Staff'
  },
  'admin-back-office': {
    slug: 'admin-back-office',
    name: 'Admin & Back Office',
    title: 'Hire Admin & Back Office Staff in 24 Hours',
    description: 'Hire admin executives, office assistants, data entry operators and back office staff faster with verified candidates from DeliverHire.',
    image: '/assets/lokal/categories/admin-back-office.webp',
    alt: 'Admin and Back Office Staff'
  },
  'accounting-finance': {
    slug: 'accounting-finance',
    name: 'Accounting & Finance',
    title: 'Hire Accountants & Finance Professionals in 24 Hours',
    description: 'Hire verified accountants, billing executives, cashiers and finance staff faster with AI-screened candidates from DeliverHire.',
    image: '/assets/lokal/categories/accounting-finance.webp',
    alt: 'Accounting and Finance Staff'
  }
};

const ALL_LOCATIONS_GRID = [
  { name: 'Andhra Pradesh', slug: 'andhra-pradesh', image: '/assets/lokal/locations/andhra-pradesh.webp' },
  { name: 'Delhi NCR', slug: 'delhi-ncr', image: '/assets/lokal/locations/delhi-ncr.webp' },
  { name: 'Gujarat', slug: 'gujarat', image: '/assets/lokal/locations/gujarat.webp' },
  { name: 'Karnataka', slug: 'karnataka', image: '/assets/lokal/locations/karnataka.webp' },
  { name: 'Maharashtra', slug: 'maharashtra', image: '/assets/lokal/locations/maharashtra.webp' },
  { name: 'Tamil Nadu', slug: 'tamil-nadu', image: '/assets/lokal/locations/tamil-nadu.webp' },
  { name: 'Telangana', slug: 'telangana', image: '/assets/lokal/locations/telangana.webp' }
];

const FAQS = [
  {
    q: 'When can candidates start seeing my job post?',
    a: 'Once you post a job, submissions can go live on the platform in less than 15 mins after being reviewed by our Verification Team.'
  },
  {
    q: 'How do I access leads that have applied to my job Ad post?',
    a: 'You can access all applicant profiles directly in your Employer Dashboard under Manage Jobs. You can view screened contact numbers and call them directly.'
  },
  {
    q: 'Do you have any bulk recruiting plans if I wish to hire more than ten people?',
    a: 'Yes, we provide specialized Enterprise Bulk Hiring plans designed for high-volume staffing and rapid store or hub rollouts.'
  },
  {
    q: 'How does the platform help in finding the right candidates?',
    a: 'We leverage AI screening to pre-qualify candidates based on skills, experience, smartphone availability, and hyper-local proximity.'
  }
];

export const CategoryHiringPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();

  const normalizedSlug = (categorySlug || 'security-housekeeping').toLowerCase().trim();
  const categoryData = CATEGORIES_DATA[normalizedSlug] || CATEGORIES_DATA['security-housekeeping'];

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [roleModalState, setRoleModalState] = useState<{ isOpen: boolean; type: RoleModalType }>({
    isOpen: false,
    type: 'create_job',
  });
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [normalizedSlug]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Other categories excluding current one
  const otherCategories = Object.values(CATEGORIES_DATA).filter(
    (c) => c.slug !== categoryData.slug
  );

  return (
    <div className="bg-white min-h-screen">

      {/* 1. HERO SECTION (Exact section_category_hero from DeliverHire) */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column Text & CTAs */}
          <div className="lg:col-span-6 space-y-6">

            {/* Discount Pill Badge with Shine Animation */}
            <div className="hero-offer-wrap">
              <div className="hero_offer">
                Up to 40% OFF on your first job listing
              </div>
            </div>

            {/* Main Category Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-[1.12]">
              {categoryData.title}
            </h1>

            {/* Subtitle Description */}
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-xl">
              {categoryData.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => setRoleModalState({ isOpen: true, type: 'create_job' })}
                className="px-8 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-md shadow-orange-500/20 transition active:scale-95"
              >
                Start Hiring
              </button>
              <Link
                to="/pricing"
                className="px-8 py-3.5 rounded-xl border-2 border-slate-200 hover:border-orange-400 bg-white hover:bg-orange-50/50 text-slate-800 font-bold text-sm transition"
              >
                View Pricing
              </Link>
            </div>

            {/* Recruiter Metric */}
            <div className="pt-2">
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                AI Screened Candidates • Trusted by Over 1 Lakh recruiters
              </p>
            </div>

          </div>

          {/* Right Column: Category Illustration Graphic */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg transition-transform hover:scale-[1.01] duration-300">
              <img
                src={categoryData.image}
                alt={categoryData.alt}
                className="w-full h-auto object-cover rounded-3xl shadow-xl border border-slate-200/80 drop-shadow-md"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 2. POST A JOB IN 3 SIMPLE STEPS (Exact feature_section from DeliverHire) */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">

          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Post a job in 3 simple steps
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Hire qualified {categoryData.name} candidates in less than 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left Column: Visual stepimg from DeliverHire */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-white p-4 rounded-3xl border border-slate-200 shadow-md">
                <img
                  src="/assets/lokal/categories/stepimg.webp"
                  alt="Job posting form steps"
                  className="w-full h-auto object-contain rounded-2xl"
                />
              </div>
            </div>

            {/* Right Column: 3 Steps Cards */}
            <div className="lg:col-span-7 space-y-4">

              {/* Step 1 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 font-black text-base flex items-center justify-center shrink-0 border border-orange-200">
                  1
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-900">Post job details</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium pt-1">
                    Add title, {categoryData.name} role, and basic job information.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 font-black text-base flex items-center justify-center shrink-0 border border-orange-200">
                  2
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-900">Set candidate requirements</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium pt-1">
                    Define skills, job type, salary range, and hiring location preferences.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-black text-base flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-900">Get verified candidate responses</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium pt-1">
                    Connect with interested candidates via direct recruiter calls and screened applications.
                  </p>
                </div>
              </div>

              {/* CTA button under steps */}
              <div className="pt-2">
                <button
                  onClick={() => setRoleModalState({ isOpen: true, type: 'create_job' })}
                  className="px-8 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-md shadow-orange-500/20 transition active:scale-95"
                >
                  Post a Job Now →
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. GET ACCESS TO 1.5 CR CANDIDATES ACROSS INDIA (Section-16 from DeliverHire) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Get access to 1.5 Cr Candidates Across India
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Hire {categoryData.name} staff across top hiring states and regional clusters.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {ALL_LOCATIONS_GRID.map((loc, idx) => (
            <Link
              key={idx}
              to={`/locations/${loc.slug}`}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1 text-center flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <h3 className="font-black text-xs sm:text-sm text-slate-900 group-hover:text-orange-500 transition-colors">
                  {loc.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

      </section>

      {/* 4. POST JOBS AND HIRE CANDIDATES FROM 1500+ JOB ROLES (Exact section_categories from DeliverHire) */}
      <section className="py-16 bg-slate-50/70 border-t border-slate-200/80 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Post jobs and hire candidates from 1500+ Job roles
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Explore other frontline and delivery job categories.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {otherCategories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/category/${cat.slug}`}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-orange-500 transition-colors line-clamp-1">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

      </section>

      {/* 5. HOW CAN WE HELP YOU? (FAQs) */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            How can we help you?
          </h2>
        </div>

        <div className="space-y-4 pt-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="border-b border-slate-200 pb-4 transition"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left flex items-center justify-between gap-4 font-black text-sm text-slate-900 hover:text-orange-500 transition"
              >
                <span>{faq.q}</span>
                <span className={`w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center shrink-0 transition-transform ${openFaq === idx ? 'rotate-90 bg-[#F97316] border-orange-500 text-white' : 'text-slate-400'}`}>
                  ›
                </span>
              </button>

              {openFaq === idx && (
                <div className="pt-3 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Modals */}
      <RoleSelectionModal
        isOpen={roleModalState.isOpen}
        onClose={() => setRoleModalState((prev) => ({ ...prev, isOpen: false }))}
        type={roleModalState.type}
        onOpenAppRedirect={() => setIsAppModalOpen(true)}
      />

      <AppRedirectModal
        isOpen={isAppModalOpen}
        onClose={() => setIsAppModalOpen(false)}
      />

    </div>
  );
};

