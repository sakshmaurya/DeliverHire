import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  MapPin,
  Tag,
  Zap,
  ArrowRight
} from 'lucide-react';

const NATIONWIDE_LOCATIONS = [
  { name: 'Maharashtra', slug: 'maharashtra' },
  { name: 'Andhra Pradesh', slug: 'andhra-pradesh' },
  { name: 'Telangana', slug: 'telangana' },
  { name: 'Tamil Nadu', slug: 'tamil-nadu' },
  { name: 'Karnataka', slug: 'karnataka' },
  { name: 'Mumbai', slug: 'mumbai' },
  { name: 'Gujarat', slug: 'gujarat' }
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
      role: 'Hiring Manager (Mumbai)'
    }
  ]
];

const PRICING_FAQS = [
  {
    q: 'When can candidates start seeing my job post?',
    a: 'Your job post goes live within 15 minutes of review. Relevant delivery and frontline candidates in your targeted district receive immediate notifications and can call you directly.'
  },
  {
    q: 'How do I access leads that have applied to my job Ad post?',
    a: 'All candidate leads appear directly in your Recruiter Dashboard. You get their verified phone numbers, qualification, experience, and vehicle details to connect via phone or WhatsApp.'
  },
  {
    q: 'Do you have any bulk recruiting plans if I wish to hire more than ten people?',
    a: 'Yes, our custom plans for 4+ postings start at just ₹799 per posting with dedicated account management, bulk database unlocking, and priority dark-store/hub deployment.'
  },
  {
    q: 'How can I access my advertiser dashboard?',
    a: 'Simply login with your registered 10-digit mobile number using instant OTP verification. You can track all active and expired jobs in one place.'
  },
  {
    q: 'How does Lokal help in finding the right candidates for an employer?',
    a: 'We leverage hyperlocal district targeting within a 3-7 km radius, pre-screen candidates for skills, vehicle, and smartphone requirements, and enable direct phone calls from applicants.'
  },
  {
    q: 'What types of payment do you accept?',
    a: 'We accept UPI, all major Credit/Debit cards, Net Banking, and corporate invoices with full GST input credit.'
  }
];

export const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  // Postings tab: '1' | '2' | '3' | '4'
  const [postingsTab, setPostingsTab] = useState<'1' | '2' | '3' | '4'>('1');
  // State toggle: Standard Nationwide Rates vs Mumbai Exclusive Rates
  const [isMumbaiPricing, setIsMumbaiPricing] = useState<boolean>(true);
  const cardsContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollCards = (direction: 'left' | 'right') => {
    const grid = cardsContainerRef.current?.querySelector('.lp-dgrid') as HTMLElement | null;
    if (!grid) return;
    const offset = direction === 'left' ? -280 : 280;
    grid.scrollBy({ left: offset, behavior: 'smooth' });
  };

  // Testimonial slider state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Order state
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderNotice, setOrderNotice] = useState('');

  // Auto-play testimonials carousel continuously every 3500ms
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleBuyPlan = (planName: string, price: number) => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/pricing');
      return;
    }
    const planId = planName.includes('Basic') ? 1 : planName.includes('Gold') ? 3 : 2;
    navigate('/payment', {
      state: {
        planId,
        planName,
        price,
        city: isMumbaiPricing ? 'Mumbai' : 'All India',
      },
    });
  };

  return (
    <div className="bg-white min-h-screen">

      {/* Toast Alert */}
      {orderNotice && (
        <div className="fixed top-6 right-6 z-50 bg-[#191919] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0" />
          <span className="text-sm font-semibold">{orderNotice}</span>
        </div>
      )}

      <div className="lokal-pricing">

        {/* ===== ABOVE: Mumbai exclusive teaser ===== */}
        <section className="dl-hero">
          <span className="dl-eyebrow dl-eyebrow--ex">
            <i className="dl-spark">✦</i>
            EXCLUSIVE · MUMBAI ONLY
            <i className="dl-spark dl-spark--b">✦</i>
          </span>
          <h2 className="dl-hero-title">
            Exclusive pricing, made for <span className="dl-hl">Mumbai</span>
          </h2>
          <p className="dl-hero-sub">
            Special Mumbai rates on every plan — hire verified local candidates for less.
          </p>

          <div
            onClick={() => {
              setIsMumbaiPricing(true);
              const el = document.getElementById('lokal-plans');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="dl-offer dl-link cursor-pointer"
            role="button"
            tabIndex={0}
          >
            <span className="dl-offer-inner">
              <img
                src="/assets/lokal/mumbai-banner.jpg"
                alt="Special pricing for Mumbai. Post a job in seconds. Get candidates from DeliverHire. Up to 40% off."
                className="dl-offer-img"
              />
              <span className="dl-offer-shine"></span>
            </span>
          </div>

          <button
            onClick={() => {
              setIsMumbaiPricing(!isMumbaiPricing);
              const el = document.getElementById('lokal-plans');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="dl-go dl-link border-none cursor-pointer"
          >
            {isMumbaiPricing ? 'Viewing Mumbai Pricing (Active)' : 'View Mumbai pricing'}
            <span>→</span>
          </button>
        </section>

        {/* ===== ABOVE: compact hero ===== */}
        <section className="lp-hero">
          <span className="lp-eyebrow">
            PRICING
          </span>
          <h1 className="lp-hero-title">
            Simple, transparent pricing
          </h1>
          <p className="lp-hero-sub">
            Plans that scale with your hiring needs — no hidden charges.
          </p>
          <a className="lp-scroll" href="#lokal-plans">
            View other state plans ↓
          </a>
        </section>

        {/* ===== PLANS WRAPPER ===== */}
        <div className="lp-plans" id="lokal-plans">

          {/* Postings question */}
          <p className="lp-postings-q">
            How many job postings do you need?
          </p>

          {/* Regional Rate Mode Indicator */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-xs text-slate-500 font-medium">Pricing Region:</span>
            <button
              onClick={() => setIsMumbaiPricing(false)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition ${!isMumbaiPricing
                ? 'bg-[#111827] text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              All States (Standard)
            </button>
            <button
              onClick={() => setIsMumbaiPricing(true)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1 ${isMumbaiPricing
                ? 'bg-[#F97316] text-white shadow-sm'
                : 'bg-orange-50 text-orange-950 border border-orange-200 hover:bg-orange-100'
                }`}
            >
              <Sparkles className="w-3 h-3 text-orange-500" />
              <span>Mumbai Special (Up to 40% OFF)</span>
            </button>
          </div>

          {/* Postings count tabs */}
          <div aria-label="Number of job postings" className="lp-postings-tabs" role="tablist">
            <button
              onClick={() => setPostingsTab('1')}
              className={`lp-ptab ${postingsTab === '1' ? 'active' : ''}`}
              type="button"
            >
              1 Posting
            </button>
            <button
              onClick={() => setPostingsTab('2')}
              className={`lp-ptab ${postingsTab === '2' ? 'active' : ''}`}
              type="button"
            >
              2 Postings
            </button>
            <button
              onClick={() => setPostingsTab('3')}
              className={`lp-ptab ${postingsTab === '3' ? 'active' : ''}`}
              type="button"
            >
              3 Postings
            </button>
            <button
              onClick={() => setPostingsTab('4')}
              className={`lp-ptab ${postingsTab === '4' ? 'active' : ''}`}
              type="button"
            >
              4+ Postings
            </button>
          </div>

          <div className="lp-swipe-hint">
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollCards('left')}
                aria-label="Previous plan"
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span>👉 Swipe to compare plans</span>
              <button
                type="button"
                onClick={() => scrollCards('right')}
                aria-label="Next plan"
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div ref={cardsContainerRef}>

          {/* ===== 1 POSTING PANEL ===== */}
          {postingsTab === '1' && (
            <div className="lp-ppanel active">
              <div className="lp-dgrid">

                {/* 1. Basic Plan */}
                <div className="lp-dcard">
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Basic</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹1,199' : '₹1,899'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹1,999' : '₹2,299'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '40% off' : '17% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 1</li>
                    <li className="lp-no">Job Featured on Top</li>
                    <li className="lp-no">Screened Leads</li>
                    <li className="lp-no">Database Access</li>
                    <li className="lp-no">WhatsApp Boosting Alerts</li>
                    <li className="lp-no">Partner App Applies (Sahi Jobs)</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Basic', isMumbaiPricing ? 1199 : 1899)}
                    disabled={isOrdering}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

                {/* 2. Silver Plan (MOST POPULAR) */}
                <div className="lp-dcard lp-dcard--popular">
                  <span className="lp-pbadge">MOST POPULAR</span>
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Silver</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹1,499' : '₹2,299'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹2,499' : '₹2,999'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '40% off' : '23% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 2</li>
                    <li>Job Featured on Top</li>
                    <li>Screened Leads - 25</li>
                    <li>Database Access - 50 Profiles</li>
                    <li className="lp-no">WhatsApp Boosting Alerts</li>
                    <li className="lp-no">Partner App Applies (Sahi Jobs)</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Silver', isMumbaiPricing ? 1499 : 2299)}
                    disabled={isOrdering}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

                {/* 3. Gold Plan */}
                <div className="lp-dcard">
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Gold</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹1,799' : '₹2,799'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹2,999' : '₹3,999'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '40% off' : '30% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 4</li>
                    <li>Job Featured on Top</li>
                    <li>Screened Leads - 50</li>
                    <li>Database Access - 100 Profiles</li>
                    <li>WhatsApp Boosting Alerts - 1 Alert</li>
                    <li>Partner App Applies (Sahi Jobs)</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Gold', isMumbaiPricing ? 1799 : 2799)}
                    disabled={isOrdering}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* ===== 2 POSTINGS PANEL ===== */}
          {postingsTab === '2' && (
            <div className="lp-ppanel active">
              <div className="lp-dgrid">

                {/* Basic 2 Postings */}
                <div className="lp-dcard">
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Basic (2 Jobs)</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹1,998' : '₹2,804'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹3,598' : '₹4,598'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '44% off' : '39% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>2 Active Job Posts</li>
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 2</li>
                    <li className="lp-no">Job Featured on Top</li>
                    <li className="lp-no">Screened Leads</li>
                    <li className="lp-no">Database Access</li>
                    <li className="lp-no">WhatsApp Boosting Alerts</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Basic 2 Jobs', isMumbaiPricing ? 1998 : 2804)}
                    disabled={isOrdering}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Silver 2 Postings (MOST POPULAR) */}
                <div className="lp-dcard lp-dcard--popular">
                  <span className="lp-pbadge">MOST POPULAR</span>
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Silver (2 Jobs)</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹2,498' : '₹3,598'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹4,498' : '₹5,998'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '44% off' : '40% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>2 Active Job Posts</li>
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 4</li>
                    <li>Job Featured on Top</li>
                    <li>Screened Leads - 50</li>
                    <li>Database Access - 100 Profiles</li>
                    <li className="lp-no">WhatsApp Boosting Alerts</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Silver 2 Jobs', isMumbaiPricing ? 2498 : 3598)}
                    disabled={isOrdering}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Gold 2 Postings */}
                <div className="lp-dcard">
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Gold (2 Jobs)</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹2,998' : '₹5,038'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹5,398' : '₹7,998'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '44% off' : '37% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>2 Active Job Posts</li>
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 8</li>
                    <li>Job Featured on Top</li>
                    <li>Screened Leads - 100</li>
                    <li>Database Access - 200 Profiles</li>
                    <li>WhatsApp Boosting Alerts - 2 Alerts</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Gold 2 Jobs', isMumbaiPricing ? 2998 : 5038)}
                    disabled={isOrdering}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* ===== 3 POSTINGS PANEL ===== */}
          {postingsTab === '3' && (
            <div className="lp-ppanel active">
              <div className="lp-dgrid">

                {/* Basic 3 Postings */}
                <div className="lp-dcard">
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Basic (3 Jobs)</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹2,697' : '₹3,586'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹5,397' : '₹6,897'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '50% off' : '48% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>3 Active Job Posts</li>
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 3</li>
                    <li className="lp-no">Job Featured on Top</li>
                    <li className="lp-no">Screened Leads</li>
                    <li className="lp-no">Database Access</li>
                    <li className="lp-no">WhatsApp Boosting Alerts</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Basic 3 Jobs', isMumbaiPricing ? 2697 : 3586)}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Silver 3 Postings (MOST POPULAR) */}
                <div className="lp-dcard lp-dcard--popular">
                  <span className="lp-pbadge">MOST POPULAR</span>
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Silver (3 Jobs)</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹3,297' : '₹4,498'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹6,597' : '₹8,997'}
                    </span>
                    <span className="lp-dsave">
                      50% off
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>3 Active Job Posts</li>
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 6</li>
                    <li>Job Featured on Top</li>
                    <li>Screened Leads - 75</li>
                    <li>Database Access - 150 Profiles</li>
                    <li className="lp-no">WhatsApp Boosting Alerts</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Silver 3 Jobs', isMumbaiPricing ? 3297 : 4498)}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Gold 3 Postings */}
                <div className="lp-dcard">
                  <div className="lp-dcard-top">
                    <span className="lp-dcard-label">Gold (3 Jobs)</span>
                  </div>
                  <div className="lp-dprice">
                    <span className="lp-damt">
                      {isMumbaiPricing ? '₹3,897' : '₹6,838'}
                    </span>
                    <span className="lp-dstrike">
                      {isMumbaiPricing ? '₹7,797' : '₹11,997'}
                    </span>
                    <span className="lp-dsave">
                      {isMumbaiPricing ? '50% off' : '43% off'}
                    </span>
                  </div>
                  <ul className="lp-dfeat">
                    <li>3 Active Job Posts</li>
                    <li>Unlimited Job Applications</li>
                    <li>30 Day Job Validity</li>
                    <li>Notifications to Job Seekers - 12</li>
                    <li>Job Featured on Top</li>
                    <li>Screened Leads - 150</li>
                    <li>Database Access - 300 Profiles</li>
                    <li>WhatsApp Boosting Alerts - 3 Alerts</li>
                  </ul>
                  <button
                    onClick={() => handleBuyPlan('Gold 3 Jobs', isMumbaiPricing ? 3897 : 6838)}
                    className="lp-cta w-full border-none cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* ===== 4+ POSTINGS CUSTOM PLAN ===== */}
          {postingsTab === '4' && (
            <div className="lp-ppanel active">
              <div className="lp-custom-card">
                <div className="lp-custom-head">
                  <div>
                    <span className="lp-custom-eyebrow">CUSTOM PLAN</span>
                    <div className="lp-custom-price">
                      <span className="lp-custom-pre">Starting at</span>
                      <span className="lp-custom-amt">₹799</span>
                      <span className="lp-custom-per">per posting</span>
                    </div>
                    <p className="lp-custom-sub">
                      The more you hire, the less you pay.
                    </p>
                  </div>

                  <div>
                    <Link
                      to="/contact"
                      className="lp-cta lp-cta-outline font-bold"
                    >
                      <span>Contact Sales</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <hr className="lp-custom-divider" />

                <div className="lp-custom-label">
                  EVERYTHING IN 3+ POSTINGS, PLUS:
                </div>

                <div className="lp-custom-feat-grid">
                  <ul className="lp-dfeat">
                    <li>Lowest Price per Posting</li>
                    <li>Higher Database Access</li>
                    <li>Volume Discounts</li>
                  </ul>
                  <ul className="lp-dfeat">
                    <li>Dedicated Account Manager</li>
                    <li>More Verified Leads</li>
                    <li>Priority Support</li>
                  </ul>
                  <ul className="lp-dfeat">
                    <li>Flexible Hiring Packages</li>
                    <li>Custom District Radius Routing</li>
                    <li>Enterprise Billing & Invoicing</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* GST note */}
          <p className="lp-gst">
            *All prices are excluding GST.
          </p>

          {/* Value strip */}
          </div>

          <div className="lp-values">
            <div className="lp-value">
              <div className="lp-vicon">
                <MapPin />
              </div>
              <h4>Hyperlocal reach</h4>
              <p>Target candidates in the right district, right when you need them.</p>
            </div>
            <div className="lp-value">
              <div className="lp-vicon">
                <Tag />
              </div>
              <h4>Affordable plans</h4>
              <p>Flexible pricing tailored to businesses of every size.</p>
            </div>
            <div className="lp-value">
              <div className="lp-vicon">
                <Zap />
              </div>
              <h4>Fast hiring</h4>
              <p>Post in minutes, start receiving candidate applications within hours.</p>
            </div>
          </div>

          {/* Final CTA (Styled exactly like HomePage Executive DeliverHire Banner) */}
          <div className="mt-14 bg-gradient-to-r from-[#0F172A] via-[#C2410C] to-[#0F172A] rounded-3xl p-8 sm:p-12 text-center text-white space-y-4 shadow-xl border border-slate-800 transition-all">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Ready to hire your next great candidate?
            </h2>
            <p className="text-sm sm:text-base text-orange-100 font-medium max-w-xl mx-auto">
              Get candidates from 1.5 Cr+ verified delivery & frontline pool across India
            </p>
            <div className="pt-2">
              <Link
                to="/employer/jobs/create"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-lg shadow-orange-500/30 transition transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>Post a job now</span>
                <span className="text-base">→</span>
              </Link>
            </div>
          </div>

        </div>

      </div>

      {/* Nationwide Hiring Network Scroller (Infinite Smooth Auto-Scroll matching HomePage) */}
      <section className="py-16 max-w-7xl mx-auto px-4 text-center space-y-8 overflow-hidden border-t border-slate-100">
        <div className="space-y-2 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Nationwide Hiring Network
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-2xl mx-auto">
            Access verified candidates across major hiring markets including Maharashtra, Karnataka, Tamil Nadu, Telangana, Gujarat and Mumbai.
          </p>
        </div>

        {/* Infinite Horizontal Scroller Track */}
        <div className="scroller-container py-2">
          <div className="scroller-track gap-4 sm:gap-6">
            {/* Duplicated items for continuous seamless loop */}
            {[...NATIONWIDE_LOCATIONS, ...NATIONWIDE_LOCATIONS, ...NATIONWIDE_LOCATIONS].map((loc, idx) => (
              <Link
                key={idx}
                to={`/locations/${loc.slug}`}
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

      {/* Our Happy Recruiters Testimonials Carousel (Exact Webflow hire.getlokalapp.com) */}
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

            {/* Left/Right Buttons */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + TESTIMONIAL_SLIDES.length) % TESTIMONIAL_SLIDES.length)}
              className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition z-10 text-xl font-bold"
              aria-label="Previous review"
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length)}
              className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition z-10 text-xl font-bold"
              aria-label="Next review"
            >
              ›
            </button>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 pt-6">
              {TESTIMONIAL_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all duration-300 rounded-full ${currentSlide === idx ? 'w-7 h-2.5 bg-[#F97316]' : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Accordion */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-4 pt-4">
          {PRICING_FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="border-b border-slate-200 pb-4 transition"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left flex items-center justify-between gap-4 font-black text-sm text-slate-900 hover:text-orange-500 transition"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-orange-500' : ''}`} />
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

    </div>
  );
};
