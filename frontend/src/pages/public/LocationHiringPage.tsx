import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { RoleSelectionModal, RoleModalType } from '../../components/common/RoleSelectionModal';
import { AppRedirectModal } from '../../components/common/AppRedirectModal';

interface CityData {
  name: string;
  image: string;
  slug: string;
}

interface StateData {
  name: string;
  slug: string;
  landmarkImage: string;
  landmarkAlt: string;
  cities: CityData[];
}

export const STATE_LOCATION_DATA: Record<string, StateData> = {
  maharashtra: {
    name: 'Maharashtra',
    slug: 'maharashtra',
    landmarkImage: '/assets/lokal/locations/maharashtra.webp',
    landmarkAlt: 'Gateway of India in Maharashtra',
    cities: [
      { name: 'Nagpur', image: '/assets/lokal/cities/nagpur.webp', slug: 'nagpur' },
      { name: 'Pune', image: '/assets/lokal/cities/pune.webp', slug: 'pune' },
      { name: 'Mumbai', image: '/assets/lokal/cities/mumbai.jpeg', slug: 'mumbai' }
    ]
  },
  karnataka: {
    name: 'Karnataka',
    slug: 'karnataka',
    landmarkImage: '/assets/lokal/locations/karnataka.webp',
    landmarkAlt: 'Vidhana Soudha in Karnataka',
    cities: [
      { name: 'Hubballi-Dharwad', image: '/assets/lokal/cities/hubballi-dharwad.webp', slug: 'hubballi-dharwad' },
      { name: 'Mysuru', image: '/assets/lokal/cities/mysuru.webp', slug: 'mysuru' },
      { name: 'Bengaluru', image: '/assets/lokal/cities/bengaluru.jpeg', slug: 'bengaluru' }
    ]
  },
  telangana: {
    name: 'Telangana',
    slug: 'telangana',
    landmarkImage: '/assets/lokal/locations/telangana.webp',
    landmarkAlt: 'Charminar in Telangana',
    cities: [
      { name: 'Nizamabad', image: '/assets/lokal/cities/hyderabad.webp', slug: 'nizamabad' },
      { name: 'Warangal', image: '/assets/lokal/cities/hyderabad.webp', slug: 'warangal' },
      { name: 'Hyderabad', image: '/assets/lokal/cities/hyderabad.webp', slug: 'hyderabad' }
    ]
  },
  'andhra-pradesh': {
    name: 'Andhra Pradesh',
    slug: 'andhra-pradesh',
    landmarkImage: '/assets/lokal/locations/andhra-pradesh.webp',
    landmarkAlt: 'Landmark of Andhra Pradesh',
    cities: [
      { name: 'Guntur', image: '/assets/lokal/cities/visakhapatnam.webp', slug: 'guntur' },
      { name: 'Vijayawada', image: '/assets/lokal/cities/visakhapatnam.webp', slug: 'vijayawada' },
      { name: 'Visakhapatnam', image: '/assets/lokal/cities/visakhapatnam.webp', slug: 'visakhapatnam' }
    ]
  },
  'tamil-nadu': {
    name: 'Tamil Nadu',
    slug: 'tamil-nadu',
    landmarkImage: '/assets/lokal/locations/tamil-nadu.webp',
    landmarkAlt: 'Landmark of Tamil Nadu',
    cities: [
      { name: 'Chennai', image: '/assets/lokal/cities/chennai.webp', slug: 'chennai' },
      { name: 'Madurai', image: '/assets/lokal/cities/chennai.webp', slug: 'madurai' },
      { name: 'Coimbatore', image: '/assets/lokal/cities/chennai.webp', slug: 'coimbatore' }
    ]
  },
  'delhi-ncr': {
    name: 'Delhi NCR',
    slug: 'delhi-ncr',
    landmarkImage: '/assets/lokal/locations/delhi-ncr.webp',
    landmarkAlt: 'India Gate in Delhi NCR',
    cities: [
      { name: 'Noida', image: '/assets/lokal/cities/noida.webp', slug: 'noida' },
      { name: 'Gurgaon', image: '/assets/lokal/cities/gurgaon.webp', slug: 'gurgaon' },
      { name: 'Delhi', image: '/assets/lokal/cities/delhi.webp', slug: 'delhi' }
    ]
  },
  gujarat: {
    name: 'Gujarat',
    slug: 'gujarat',
    landmarkImage: '/assets/lokal/locations/gujarat.webp',
    landmarkAlt: 'Statue of Unity in Gujarat',
    cities: [
      { name: 'Vadodara', image: '/assets/lokal/cities/vadodara.webp', slug: 'vadodara' },
      { name: 'Surat', image: '/assets/lokal/cities/surat.webp', slug: 'surat' },
      { name: 'Ahmedabad', image: '/assets/lokal/cities/ahmedabad.webp', slug: 'ahmedabad' }
    ]
  }
};

export const NATIONWIDE_LIST = [
  { name: 'Maharashtra', slug: 'maharashtra', path: '/locations/maharashtra' },
  { name: 'Andhra Pradesh', slug: 'andhra-pradesh', path: '/locations/andhra-pradesh' },
  { name: 'Telangana', slug: 'telangana', path: '/locations/telangana' },
  { name: 'Tamil Nadu', slug: 'tamil-nadu', path: '/locations/tamil-nadu' },
  { name: 'Karnataka', slug: 'karnataka', path: '/locations/karnataka' },
  { name: 'Delhi NCR', slug: 'delhi-ncr', path: '/locations/delhi-ncr' },
  { name: 'Gujarat', slug: 'gujarat', path: '/locations/gujarat' }
];

const ACCORDION_ITEMS = [
  {
    id: 0,
    title: 'AI Screened Candidates',
    desc: 'Automatically qualify applicants based on role requirements, work experience, availability and hiring intent.',
    image: '/assets/lokal/ai-screened.webp',
    alt: 'AI Screened Candidates - Profile'
  },
  {
    id: 1,
    title: 'Profile Recommendations',
    desc: 'Get candidate recommendations tailored to your job posting and location for immediate interview calls.',
    image: '/assets/lokal/profile-recommendations.webp',
    alt: 'Profile Recommendations'
  },
  {
    id: 2,
    title: 'Hire Local Candidates Across 120+ Districts',
    desc: 'Connect with local candidates across 120+ districts in your state to build strong frontline & delivery teams.',
    image: '/assets/lokal/local-hiring-districts.webp',
    alt: 'Local Candidates Across 120+ Districts'
  },
  {
    id: 3,
    title: 'Choose from 1500+ Job Roles',
    desc: 'Hire delivery riders, drivers, sales executives, warehouse staff, and over 1,500+ frontline job roles.',
    image: '/assets/lokal/choose-roles.webp',
    alt: 'Choose from 1500+ Job Roles'
  }
];

const TESTIMONIAL_SLIDES = [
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
    a: 'We leverage AI screening to pre-qualify candidates based on vehicle ownership, driving licence, smartphone compatibility, and hyper-local proximity.'
  }
];

export const LocationHiringPage: React.FC = () => {
  const { stateSlug, citySlug } = useParams<{ stateSlug?: string; citySlug?: string }>();

  // Find state data
  const normalizedSlug = (stateSlug || 'maharashtra').toLowerCase().trim();
  const stateData = STATE_LOCATION_DATA[normalizedSlug] || STATE_LOCATION_DATA['maharashtra'];

  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSlidePaused, setIsSlidePaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [roleModalState, setRoleModalState] = useState<{ isOpen: boolean; type: RoleModalType }>({
    isOpen: false,
    type: 'create_job',
  });
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);

  // Autoplay Testimonial slider continuously every 3500ms
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [normalizedSlug, citySlug]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const displayName = citySlug
    ? citySlug.charAt(0).toUpperCase() + citySlug.slice(1).replace('-', ' ')
    : stateData.name;

  return (
    <div className="bg-white min-h-screen">

      {/* 1. HERO SECTION (Exact Section 6 from https://hire.getlokalapp.com/locations/maharashtra) */}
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

            {/* Main Location Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-slate-900 tracking-tight leading-[1.12]">
              Hire Employees across {displayName} within 24 Hrs
            </h1>

            {/* CTAs */}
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

            {/* Candidate Scale Metrics */}
            <div className="pt-2">
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                1.5Cr+ Candidates • AI Screened • Trusted by 10,000+ recruiters
              </p>
            </div>

          </div>

          {/* Right Column: State Landmark Monument Graphic (Gateway of India, Vidhana Soudha, Charminar, etc.) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg transition-transform hover:scale-[1.01] duration-300">
              <img
                src={stateData.landmarkImage}
                alt={stateData.landmarkAlt}
                className="w-full h-auto object-cover rounded-3xl shadow-xl border border-slate-200/80 drop-shadow-md"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 2. HOW TO HIRE EMPLOYEES ACROSS [STATE] IN 24 HRS (Section 3 from reference site) */}
      <section className="py-14 bg-slate-50/70 border-y border-slate-200/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-10">

          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              How to Hire Employees across <span className="text-orange-500">{displayName}</span> in 24 Hrs
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Simple 4-step process to fill your vacancies faster.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Step 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 font-black text-sm flex items-center justify-center border border-orange-200">
                1
              </div>
              <h3 className="font-black text-sm sm:text-base text-slate-900">
                Create Job Listing
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Post your requirement in under 3 minutes with role details and salary.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 font-black text-sm flex items-center justify-center border border-orange-200">
                2
              </div>
              <h3 className="font-black text-sm sm:text-base text-slate-900">
                Receive Interested Candidates
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Get applications from verified job seekers in your selected district instantly.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 font-black text-sm flex items-center justify-center border border-orange-200">
                3
              </div>
              <h3 className="font-black text-sm sm:text-base text-slate-900">
                Contact Candidates
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                View candidate profiles and directly contact interested riders and frontline staff.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-black text-sm flex items-center justify-center">
                4
              </div>
              <h3 className="font-black text-sm sm:text-base text-slate-900">
                Hire Faster
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Shortlist candidates, take interviews, and complete your hiring without delays.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. HIRE STAFF IN DIFFERENT CITIES ACROSS [STATE] (Section 6 from reference site with real city photos) */}
      {stateData.cities.length > 0 && (
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Hire Staff in different cities across <span className="text-orange-500">{stateData.name}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Access hyper-local verified talent pools across high-demand city hubs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {stateData.cities.map((city, idx) => (
              <div
                key={idx}
                onClick={() => setRoleModalState({ isOpen: true, type: 'create_job' })}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={city.image}
                    alt={`Hire in ${city.name}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-base text-slate-900 group-hover:text-orange-500 transition-colors">
                      {city.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Verified local candidate pool</p>
                  </div>
                  <span className="text-xs font-bold text-orange-500 group-hover:translate-x-1 transition-transform">
                    Hire →
                  </span>
                </div>
              </div>
            ))}
          </div>

        </section>
      )}

      {/* 4. NATIONWIDE HIRING NETWORK (Infinite Smooth Scroller to switch states) */}
      <section className="py-14 bg-slate-50/50 border-t border-slate-200/80 max-w-7xl mx-auto px-4 text-center space-y-8 overflow-hidden">
        <div className="space-y-2 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Nationwide Hiring Network
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Explore verified talent across all states and regional hubs in India.
          </p>
        </div>

        {/* Marquee Track */}
        <div className="scroller-container py-2">
          <div className="scroller-track gap-4 sm:gap-6">
            {[...NATIONWIDE_LIST, ...NATIONWIDE_LIST, ...NATIONWIDE_LIST].map((loc, idx) => {
              const isCurrent = loc.slug === stateData.slug;
              return (
                <Link
                  key={idx}
                  to={loc.path}
                  className={`w-44 sm:w-48 py-4 px-6 rounded-2xl border shadow-sm transition-all hover:-translate-y-1 text-center shrink-0 block ${isCurrent
                    ? 'bg-[#F97316] border-orange-500 text-white font-bold'
                    : 'bg-white border-slate-200 hover:border-orange-400 text-slate-900'
                    }`}
                >
                  <h3 className="text-base sm:text-lg font-black">
                    {loc.name}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EVERYTHING YOU NEED TO HIRE FRONTLINE STAFF (Accordion Tabs with Live Images) */}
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
                      : 'bg-white/80 border border-slate-200 hover:border-orange-300'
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

            {/* Right Dynamic Image */}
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

      {/* 6. THE SEARCH FOR HIRING STAFF ENDS HERE */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-[#0F172A] via-[#C2410C] to-[#0F172A] rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center text-white space-y-4 shadow-xl border border-slate-800 transition-all">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            The search for hiring staff ends here
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium max-w-xl mx-auto">
            Join thousands of businesses hiring faster with DeliverHire across {stateData.name}.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setRoleModalState({ isOpen: true, type: 'create_job' })}
              className="inline-block px-8 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition active:scale-95"
            >
              Start Hiring Now
            </button>
          </div>
        </div>
      </section>

      {/* 7. OUR HAPPY RECRUITERS 🎉 (Exact Webflow Autoplay Slider) */}
      <section className="section-15 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">

          <div className="text-center">
            <h2 className="heading-17 text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Happy Recruiters 🎉
            </h2>
          </div>

          <div className="slider-3 relative px-2 sm:px-4">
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

            {/* Slider Navigation Controls */}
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

            {/* Dots */}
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

      {/* 8. HOW CAN WE HELP YOU? (FAQs) */}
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

