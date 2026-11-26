import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RoleSelectionModal, RoleModalType } from '../../components/common/RoleSelectionModal';
import { AppRedirectModal } from '../../components/common/AppRedirectModal';

const NATIONWIDE_LOCATIONS = [
  { name: 'Maharashtra', path: '/locations/maharashtra' },
  { name: 'Andhra Pradesh', path: '/locations/andhra-pradesh' },
  { name: 'Telangana', path: '/locations/telangana' },
  { name: 'Tamil Nadu', path: '/locations/tamil-nadu' },
  { name: 'Karnataka', path: '/locations/karnataka' },
  { name: 'Delhi NCR', path: '/locations/delhi-ncr' },
  { name: 'Gujarat', path: '/locations/gujarat' }
];

const JOB_ROLES = [
  { name: 'Accounting & Finance', path: '/category/accounting-finance' },
  { name: 'Admin & Back Office', path: '/category/admin-back-office' },
  { name: 'Driver & Transport', path: '/category/driver-transport' },
  { name: 'Security & Housekeeping', path: '/category/security-housekeeping' },
  { name: 'Manufacturing & Factory', path: '/category/manufacturing-factory' },
  { name: 'Retail & Store Operations', path: '/category/retail-store-operations' },
  { name: 'Warehouse & Supply Chain', path: '/category/warehouse-supply-chain' },
  { name: 'Delivery & Logistics', path: '/category/delivery-logistics' },
  { name: 'Customer Support & BPO', path: '/category/customer-support-bpo' },
  { name: 'Sales & Business Development', path: '/category/sales-business-development' }
];

const ACCORDION_ITEMS = [
  {
    id: 0,
    title: 'AI Screened Candidates',
    desc: 'Automatically qualify applicants based on role requirements, work experience, availability and hiring intent.',
    image: '/assets/lokal/ai-screened.webp',
    alt: 'AI Screened Candidates - Rahul Sharma Profile'
  },
  {
    id: 1,
    title: 'Direct Recruiter Phone Calls',
    desc: 'Directly call pre-screened delivery candidates or receive incoming calls within 15 minutes. Save days of waiting for email responses.',
    image: '/assets/lokal/profile-recommendations.webp',
    alt: 'Direct Recruiter Calls & Profile Recommendations'
  },
  {
    id: 2,
    title: 'Hyperlocal District Targeting',
    desc: 'Filter and target candidates in your exact district, hub, or dark-store radius (3 to 7 km) so riders live close to work and stay longer.',
    image: '/assets/lokal/local-hiring-districts.webp',
    alt: 'Hyperlocal District Targeting across 120+ Districts'
  },
  {
    id: 3,
    title: 'Instant WhatsApp Notifications',
    desc: 'Alert active riders directly on WhatsApp when you post a job for instant 3x higher response rate and same-day joining.',
    image: '/assets/lokal/choose-roles.webp',
    alt: 'Instant WhatsApp Alerts & 1500+ Roles'
  }
];

const TESTIMONIAL_SLIDES = [
  // Slide 1 (Matches Webflow .slide-1 exactly)
  [
    {
      quote: 'I started getting candidate calls within a few hours of posting. The quality was surprisingly good and relevant to what I needed. Helped me close 2 positions quickly.',
      name: 'Ramesh Reddy',
      role: 'Retail Store Owner (Hyderabad)'
    },
    {
      quote: '"We were struggling with irrelevant applications earlier. Here, most profiles matched our requirement, so screening time reduced a lot."',
      name: 'Priya Natarajan',
      role: 'HR Executive (Chennai)'
    }
  ],
  // Slide 2 (Matches Webflow .slide-4 exactly)
  [
    {
      quote: '“Got a steady flow of candidates from day one. Easy to manage and shortlist. Will definitely use again for future hiring.”',
      name: 'Amit Deshpande',
      role: 'Operations Manager (Pune)'
    },
    {
      quote: '“Hiring used to take weeks for us. This time, we got multiple suitable candidates in just a few days. Very efficient platform.”',
      name: 'Manjunath Gowda',
      role: 'Warehouse Supervisor (Bengaluru)'
    }
  ],
  // Slide 3 (Matches Webflow .slide-5 exactly)
  [
    {
      quote: '“We received applications quickly after posting the job. Many candidates were actually relevant, which saved us a lot of effort.”',
      name: 'Hitesh Patel',
      role: 'Small Business Owner (Ahmedabad)'
    },
    {
      quote: '“Simple process and fast results. Started getting calls from interested candidates the same day. Helped us fill roles without delay.”',
      name: 'Sandeep Verma',
      role: 'Hiring Manager (Delhi NCR)'
    }
  ]
];

const FAQS = [
  {
    q: 'When can candidates start seeing my job post?',
    a: 'Your job post goes live within 15 minutes of submission once our verification team conducts a quick authenticity check. Candidates in your selected district start receiving alerts immediately.'
  },
  {
    q: 'How do I access leads that have applied to my job Ad post?',
    a: 'You can access all applicant profiles directly in your Employer Dashboard under "Manage Jobs > Applicants". You will see screened contact numbers, vehicle details, licence status, and can call them directly.'
  },
  {
    q: 'Do you have any bulk recruiting plans if I wish to hire more than ten people?',
    a: 'Yes, we provide specialized Enterprise Bulk Hiring plans designed for dark-store rollouts and large delivery fleets. Check our Bulk Hiring page or contact recruiter desk.'
  },
  {
    q: 'How can I access my advertiser dashboard?',
    a: 'Click "Login" in the header, select "I am an Employer", and enter your registered mobile number. You will receive an instant 6-digit OTP to access your full employer console.'
  },
  {
    q: 'How does DeliverHire help in finding the right candidates for an employer?',
    a: 'We leverage AI screening to pre-qualify riders based on two-wheeler ownership, active driving licence, smartphone compatibility, and immediate joining availability in your exact radius.'
  },
  {
    q: 'What types of payment do you accept?',
    a: 'We accept all major payment modes including UPI (Google Pay, PhonePe, Paytm), Net Banking, Debit/Credit Cards, and Corporate Invoicing for enterprise accounts.'
  }
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSlidePaused, setIsSlidePaused] = useState(false);
  const [roleModalState, setRoleModalState] = useState<{ isOpen: boolean; type: RoleModalType }>({
    isOpen: false,
    type: 'create_job',
  });
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);

  // Webflow-style autoplay slider every 3500ms (continuous non-blocking)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen">

      {/* 1. HERO SECTION (Matches Screenshot 1 Exactly with Live Extracted Images & Float Animation) */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column Text & CTAs */}
          <div className="lg:col-span-6 space-y-6">

            {/* Discount Pill Badge (Matches hire.getlokalapp.com exactly with shine animation) */}
            <div className="hero-offer-wrap">
              <div className="hero_offer">
                Up to 40% OFF on your first job listing
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black text-slate-900 tracking-tight leading-[1.12]">
              Hire Verified Candidates in 24 Hours
            </h1>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => setRoleModalState({ isOpen: true, type: 'create_job' })}
                className="px-8 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-md shadow-orange-500/20 transition active:scale-95"
              >
                Create Job Listing
              </button>
              <Link
                to="/pricing"
                className="px-8 py-3.5 rounded-xl border-2 border-slate-200 hover:border-orange-400 bg-white hover:bg-orange-50/50 text-slate-800 font-bold text-sm transition"
              >
                View Pricing
              </Link>
            </div>

            {/* Scale Metrics & Trust Block (Exact Webflow hire.getlokalapp.com) */}
            <div className="pt-2 space-y-1.5">
              <p className="hero_paragraph text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                Access 1.5 Cr candidates across 120+ Districts.
              </p>
              <div className="hero_trust_block text-xs sm:text-sm font-medium text-slate-600 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span>AI Screened Candidates • Trusted by Over 1 Lakh recruiters</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Recruiter Image (Matches Screenshot 1 with Gentle Float Animation) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg animate-float">
              <img
                src="/assets/lokal/hero-recruiter.webp"
                alt="Hire Verified Candidates - DeliverHire"
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 2. PARTNERSHIP STRIP (Matches Screenshot 1 Exactly) */}
      <section className="max-w-5xl mx-auto px-4 mb-16">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-left">
            <span className="text-2xl">🤝</span>
            <div>
              <h4 className="font-black text-slate-900 text-xs sm:text-sm">In Partnership With</h4>
              <p className="text-[11px] text-slate-500 font-medium">
                India's trusted job platform helping employers connect with verified local candidates.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-black text-sm bg-emerald-50 text-emerald-800 px-3 py-1 rounded-lg border border-emerald-200">
            <span>Sahi Jobs</span>
          </div>
        </div>
      </section>

      {/* 3. EVERYTHING YOU NEED TO HIRE FRONTLINE STAFF (Interactive Accordion & Live Images) */}
      <section className="py-16 bg-slate-50/80 border-y border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">

          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Everything you need to hire frontline staff
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Source, screen and connect with relevant candidates faster.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">

            {/* Left Accordion Tabs */}
            <div className="lg:col-span-5 space-y-3.5">
              {ACCORDION_ITEMS.map((item, idx) => {
                const isActive = activeFeatureIndex === idx;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveFeatureIndex(idx)}
                    className={`p-4 rounded-2xl transition cursor-pointer ${isActive
                      ? 'bg-white border-2 border-orange-500 shadow-md ring-1 ring-orange-500'
                      : 'bg-white border border-slate-200 hover:border-orange-300'
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-black text-sm text-slate-900">{item.title}</h3>
                      <span className={`text-base font-black transition-transform ${isActive ? 'text-orange-500 rotate-45' : 'text-slate-400'}`}>
                        +
                      </span>
                    </div>
                    {isActive && (
                      <p className="text-xs text-slate-600 leading-relaxed font-medium pt-2 animate-in fade-in duration-200">
                        {item.desc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Dynamic Feature Image Display (Switches with Smooth Fade & Scale Animation) */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="w-full max-w-lg transition-all duration-300">
                <img
                  key={activeFeatureIndex}
                  src={ACCORDION_ITEMS[activeFeatureIndex].image}
                  alt={ACCORDION_ITEMS[activeFeatureIndex].alt}
                  className="w-full h-auto rounded-3xl shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. MID CTA BANNER */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-[#0F172A] via-[#C2410C] to-[#0F172A] rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center text-white space-y-4 shadow-xl border border-slate-800 transition-all">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            Get Verified Candidates for just ₹130/day
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium max-w-xl mx-auto">
            Access 1.5 Cr candidates and get your first responses within hours.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setRoleModalState({ isOpen: true, type: 'create_job' })}
              className="inline-block px-8 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition active:scale-95"
            >
              Create a Job Listing
            </button>
          </div>
        </div>
      </section>

      {/* 5. NATIONWIDE HIRING NETWORK (Infinite Smooth Auto-Scroll with Pause on Hover) */}
      <section className="py-16 max-w-7xl mx-auto px-4 text-center space-y-8 overflow-hidden">
        <div className="space-y-2 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Nationwide Hiring Network
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Access verified candidates across major hiring markets including Maharashtra, Karnataka, Tamil Nadu, Telangana, Gujarat and Delhi NCR.
          </p>
        </div>

        {/* Infinite Horizontal Scroller Track */}
        <div className="scroller-container py-2">
          <div className="scroller-track gap-4 sm:gap-6">
            {/* Duplicated items for continuous seamless loop */}
            {[...NATIONWIDE_LOCATIONS, ...NATIONWIDE_LOCATIONS, ...NATIONWIDE_LOCATIONS].map((loc, idx) => (
              <Link
                key={idx}
                to={loc.path}
                className="w-44 sm:w-48 py-4 px-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-orange-500 hover:shadow-md transition-all hover:-translate-y-1 text-center shrink-0 group block"
              >
                <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-orange-500 transition-colors">
                  {loc.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CHOOSE FROM A LIST OF 1200+ JOB ROLES (Infinite Smooth Auto-Scroll with Pause on Hover) */}
      <section className="py-16 border-t border-slate-100 max-w-7xl mx-auto px-4 text-center space-y-8 overflow-hidden">
        <div className="space-y-2 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Choose from a list of 1200+ job roles
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Find qualified candidates across hundreds of other job categories.
          </p>
        </div>

        {/* Infinite Horizontal Scroller Track for Roles */}
        <div className="scroller-container py-2">
          <div className="scroller-track-roles gap-4 sm:gap-6">
            {/* Duplicated items for continuous seamless loop */}
            {[...JOB_ROLES, ...JOB_ROLES, ...JOB_ROLES].map((role, idx) => (
              <Link
                key={idx}
                to={role.path}
                className="min-w-[220px] sm:min-w-[250px] py-4 px-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-orange-500 hover:shadow-md transition-all hover:-translate-y-1 text-center shrink-0 group block"
              >
                <h3 className="text-sm sm:text-base font-bold text-slate-800 group-hover:text-orange-500 transition-colors">
                  {role.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR HAPPY RECRUITERS 🎉 (Exact Webflow Autoplay Slider from hire.getlokalapp.com) */}
      <section className="section-15 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">

          <div className="text-center">
            <h2 className="heading-17 text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Happy Recruiters 🎉
            </h2>
          </div>

          {/* Webflow Slider Container with Uninterrupted Autoplay */}
          <div className="slider-3 relative px-2 sm:px-4">
            {/* Slider Viewport */}
            <div className="overflow-hidden rounded-2xl py-2">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {TESTIMONIAL_SLIDES.map((slide, slideIdx) => (
                  <div key={slideIdx} className="w-full shrink-0 px-2">
                    <div className="div-block-42">
                      {slide.map((t, idx) => (
                        <div
                          key={idx}
                          className="div-block-43"
                        >
                          <div className="testimonial-quote">
                            {t.quote}
                          </div>
                          <div className="div-block-44">
                            <div className="recruiter-info pr-3">
                              <strong>{t.name}</strong>, {t.role}
                            </div>
                            <img
                              src="/assets/lokal/quotes.png"
                              alt="quotes"
                              className="image-25 shrink-0"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Arrow Controls */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + TESTIMONIAL_SLIDES.length) % TESTIMONIAL_SLIDES.length)}
              className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition z-10 text-xl font-bold"
              aria-label="Previous review slide"
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length)}
              className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition z-10 text-xl font-bold"
              aria-label="Next review slide"
            >
              ›
            </button>

            {/* Slide Pagination Dots (Matches Webflow .slide-nav) */}
            <div className="flex justify-center items-center gap-2 pt-6">
              {TESTIMONIAL_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`transition-all duration-300 rounded-full ${currentSlide === idx
                    ? 'w-7 h-2.5 bg-[#241a85]'
                    : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                />
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 8. HOW CAN WE HELP YOU? (Matches Screenshot 3 Exactly) */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            How can we help you?
          </h2>
        </div>

        {/* FAQ Accordion List */}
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
