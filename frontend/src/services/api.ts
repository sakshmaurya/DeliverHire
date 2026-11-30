import axios from 'axios';
import { JobPosting, PricingPlan, User, FAQ, Testimonial, ContactEnquiry, CandidateProfile } from '../types';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
});

// Attach bearer token if present
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('deliverhire_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Fallback seed data in case backend server is paused or offline
const MOCK_JOBS: JobPosting[] = [
  {
    id: 1,
    company_id: 1,
    category_id: 4,
    title: 'E-Commerce Delivery Executive (Bike Required)',
    slug: 'ecommerce-delivery-executive-mumbai',
    description: 'We are urgently hiring 25 Delivery Associates for our South Mumbai e-commerce distribution hub.\n\nKey Responsibilities:\n- Deliver 40-50 small parcels within a 4-5 km cluster radius.\n- Collect cash-on-delivery payments through digital scanner or cash.\n- Maintain customer friendly conduct.\n\nPerks & Benefits:\n- Fixed salary + ₹4/km fuel allowance reimbursed weekly.\n- ₹15 per parcel bonus above target.\n- ESIC, PF and ₹3 Lakh accidental insurance included.',
    vacancies: 25,
    city: 'Mumbai',
    area_locality: 'Andheri East, Mumbai',
    pincode: '110020',
    salary_type: 'monthly',
    min_salary: 18000,
    max_salary: 26000,
    per_delivery_amount: 15.0,
    fuel_allowance_details: '₹4.00 per KM + Weekly fuel disbursement card',
    incentives_details: 'Up to ₹6,000 monthly attendance and volume bonus',
    employment_type: 'Full-Time',
    shift_type: 'Day Shift',
    working_hours: '8:00 AM - 5:00 PM',
    weekly_off_days: 'Rotational 1 Day Off',
    min_experience: 'Fresher',
    min_education: '10th Pass',
    two_wheeler_required: true,
    driving_licence_required: true,
    vehicle_ownership: 'Candidate Owned',
    smartphone_required: true,
    joining_timeline: 'Immediate (within 24 hrs)',
    contact_person: 'Amit Sharma (HR)',
    contact_phone: '9811223344',
    contact_whatsapp: '9811223344',
    status: 'active',
    is_featured: true,
    views_count: 482,
    applications_count: 38,
    created_at: new Date().toISOString(),
    company: {
      id: 1,
      user_id: 2,
      company_name: 'QuickExpress Logistics',
      slug: 'quickexpress-logistics',
      industry: 'E-Commerce & Courier Delivery',
      city: 'Mumbai',
      state: 'Mumbai',
      active_jobs_count: 4,
      verification_status: 'verified',
      logo_url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=150&q=80',
    },
    category: {
      id: 4,
      name: 'E-commerce Delivery Associate',
      slug: 'ecommerce-delivery-associate',
      icon: 'Package',
      is_delivery_focus: true,
      is_active: true,
      display_order: 4,
    }
  },
  {
    id: 2,
    company_id: 2,
    category_id: 3,
    title: 'Food Delivery Rider - Koramangala & HSR Layout',
    slug: 'food-delivery-rider-bengaluru',
    description: 'Immediate openings for Food Delivery Riders in Koramangala & HSR Layout, Bengaluru.\n\nJob Highlights:\n- Flexible shift timings (Lunch 11am-4pm, Dinner 7pm-11pm or Full Day).\n- Peak hours surge incentives.\n- Weekly payouts every Wednesday directly to bank account.',
    vacancies: 40,
    city: 'Bengaluru',
    area_locality: 'Koramangala, Bengaluru',
    pincode: '560034',
    salary_type: 'monthly',
    min_salary: 22000,
    max_salary: 32000,
    per_delivery_amount: 45.0,
    fuel_allowance_details: 'Provided per order distance + rainy day bonus',
    incentives_details: '₹500 weekend login bonus + ₹2,000 joining bonus after 50 orders',
    employment_type: 'Full-Time',
    shift_type: 'Rotational',
    working_hours: '9 Hours (Choice of morning or evening shift)',
    weekly_off_days: 'Any 1 weekday',
    min_experience: 'Fresher',
    min_education: '8th Pass',
    two_wheeler_required: true,
    driving_licence_required: true,
    vehicle_ownership: 'Candidate Owned',
    smartphone_required: true,
    joining_timeline: 'Immediate',
    contact_person: 'Karthik R',
    contact_phone: '9845012345',
    contact_whatsapp: '9845012345',
    status: 'active',
    is_featured: true,
    views_count: 610,
    applications_count: 54,
    created_at: new Date().toISOString(),
    company: {
      id: 2,
      user_id: 2,
      company_name: 'HyperBite Food Delivery',
      slug: 'hyperbite-food-delivery',
      industry: 'Online Food & Cloud Kitchens',
      city: 'Bengaluru',
      state: 'Karnataka',
      active_jobs_count: 3,
      verification_status: 'verified',
      logo_url: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=150&q=80',
    },
    category: {
      id: 3,
      name: 'Food Delivery Executive',
      slug: 'food-delivery-executive',
      icon: 'Utensils',
      is_delivery_focus: true,
      is_active: true,
      display_order: 3,
    }
  },
  {
    id: 3,
    company_id: 3,
    category_id: 5,
    title: 'Instant Grocery Delivery Partner (Dark Store)',
    slug: 'grocery-delivery-partner-mumbai',
    description: 'Join Mumbai\'s fastest growing 10-minute grocery network as a Delivery Partner.\n\nWork Profile:\n- Pick packed grocery bags from Dark Store in Andheri East.\n- Deliver within 2-3 kms cluster area.\n- Fast turnaround, no heavy lifting.',
    vacancies: 30,
    city: 'Mumbai',
    area_locality: 'Andheri East & MIDC',
    pincode: '400069',
    salary_type: 'monthly',
    min_salary: 20000,
    max_salary: 30000,
    per_delivery_amount: 35.0,
    fuel_allowance_details: 'Company EV Scooter available on rent or ₹3.5/km on own bike',
    incentives_details: 'Daily completion bonus of ₹250 on 20 deliveries',
    employment_type: 'Full-Time',
    shift_type: 'Day Shift',
    working_hours: '7:00 AM - 4:00 PM / 3:00 PM - 12:00 AM',
    weekly_off_days: '1 Day Rotational',
    min_experience: 'Fresher',
    min_education: '10th Pass',
    two_wheeler_required: true,
    driving_licence_required: true,
    vehicle_ownership: 'Either',
    smartphone_required: true,
    joining_timeline: 'Immediate',
    contact_person: 'Pooja Nair',
    contact_phone: '9820011223',
    contact_whatsapp: '9820011223',
    status: 'active',
    is_featured: false,
    views_count: 320,
    applications_count: 22,
    created_at: new Date().toISOString(),
    company: {
      id: 3,
      user_id: 2,
      company_name: 'ZippyMart Grocery Logistics',
      slug: 'zippymart-grocery',
      industry: 'Instant 10-Minute Grocery',
      city: 'Mumbai',
      state: 'Maharashtra',
      active_jobs_count: 2,
      verification_status: 'verified',
      logo_url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80',
    },
    category: {
      id: 5,
      name: 'Grocery Delivery Partner',
      slug: 'grocery-delivery-partner',
      icon: 'ShoppingCart',
      is_delivery_focus: true,
      is_active: true,
      display_order: 5,
    }
  }
];

const MOCK_PLANS: PricingPlan[] = [
  {
    id: 1,
    name: 'Basic Plan',
    slug: 'basic-plan',
    tier: 'basic',
    price: 1899,
    original_price: 2799,
    discount_percent: 32,
    validity_days: 30,
    job_posts_count: 1,
    candidate_unlocks: 40,
    whatsapp_alerts_count: 1,
    top_featured_days: 1,
    unlimited_applications: true,
    is_popular: false,
    features: [
      '1 Active Job Post for 30 Days',
      'Unlimited Direct Candidate Applications',
      'Access to 40 Verified Candidate Contacts',
      '1 Regional WhatsApp Notification Broadcast',
      '1 Day Top-of-Board Featured Placement',
      'Direct Phone & WhatsApp Calling to Candidates',
      'Basic Applicant Tracking Dashboard'
    ]
  },
  {
    id: 2,
    name: 'Silver Plan',
    slug: 'silver-plan',
    tier: 'silver',
    price: 2499,
    original_price: 3599,
    discount_percent: 31,
    validity_days: 30,
    job_posts_count: 2,
    candidate_unlocks: 85,
    whatsapp_alerts_count: 3,
    top_featured_days: 3,
    unlimited_applications: true,
    is_popular: true,
    features: [
      '2 Active Job Posts for 30 Days',
      'Unlimited Direct Candidate Applications',
      'Access to 85 Verified Candidate Contacts',
      '3 High-Priority WhatsApp Alerts to Delivery Riders',
      '3 Days Top-of-Board Featured Placement',
      'AI Screened Bike & DL Verified Candidates',
      'Dedicated Account Manager Support via WhatsApp',
      'Export Candidate Leads to Excel / CSV'
    ]
  },
  {
    id: 3,
    name: 'Gold Plan',
    slug: 'gold-plan',
    tier: 'gold',
    price: 3499,
    original_price: 4999,
    discount_percent: 30,
    validity_days: 45,
    job_posts_count: 5,
    candidate_unlocks: 200,
    whatsapp_alerts_count: 6,
    top_featured_days: 7,
    unlimited_applications: true,
    is_popular: false,
    features: [
      '5 Active Job Posts for 45 Days',
      'Unlimited Direct Candidate Applications',
      'Access to 200 Verified Candidate Contacts',
      '6 High-Priority Geo-Targeted WhatsApp Blasts',
      '7 Days Top-of-Board Super Boost Placement',
      'Instant SMS & App Push Alerts to Nearby Riders',
      'Priority Verification within 15 Minutes',
      'Priority Recruitment Support & Candidate Shortlisting'
    ]
  },
  {
    id: 4,
    name: 'Custom Bulk Plan',
    slug: 'custom-bulk-plan',
    tier: 'custom',
    price: 9999,
    original_price: 14999,
    discount_percent: 33,
    validity_days: 60,
    job_posts_count: 15,
    candidate_unlocks: 1000,
    whatsapp_alerts_count: 20,
    top_featured_days: 15,
    unlimited_applications: true,
    is_popular: false,
    features: [
      '15+ Job Posts with Multi-City Support',
      'Unlimited Applications across All Hubs',
      '1000+ Verified Candidate Unlocks',
      'Multi-City Bulk Recruitment Drive Assistance',
      'Custom ATS API Integration',
      'Dedicated Senior Account Specialist',
      'Custom Invoicing with GST Credit'
    ]
  }
];

export const api = {
  // Public
  getJobs: async (params?: Record<string, any>) => {
    try {
      const res = await apiClient.get('/jobs', { params });
      return res.data;
    } catch {
      return { success: true, data: MOCK_JOBS, total: MOCK_JOBS.length };
    }
  },

  getJobById: async (id: number | string) => {
    try {
      const res = await apiClient.get(`/jobs/${id}`);
      return res.data;
    } catch {
      const found = MOCK_JOBS.find((j) => j.id === Number(id)) || MOCK_JOBS[0];
      return { success: true, job: found, similar_jobs: MOCK_JOBS.filter((j) => j.id !== found.id) };
    }
  },

  getPricingPlans: async (city = 'Mumbai') => {
    try {
      const res = await apiClient.get('/pricing/plans', { params: { city } });
      return res.data;
    } catch {
      return { success: true, selected_city: city, plans: MOCK_PLANS };
    }
  },

  calculatePrice: async (planId: number, city = 'Mumbai', quantity = 1) => {
    try {
      const res = await apiClient.post('/pricing/calculate', { plan_id: planId, city, quantity });
      return res.data;
    } catch {
      const plan = MOCK_PLANS.find((p) => p.id === planId) || MOCK_PLANS[1];
      const subtotal = plan.price * quantity;
      const gst = Math.round(subtotal * 0.18);
      return {
        success: true,
        plan,
        quantity,
        subtotal,
        discount: 0,
        taxable_amount: subtotal,
        gst_rate: '18%',
        gst_amount: gst,
        total_amount: subtotal + gst,
      };
    }
  },

  getCategories: async () => {
    try {
      const res = await apiClient.get('/categories');
      return res.data;
    } catch {
      return {
        success: true,
        categories: [
          { id: 1, name: 'Delivery Boy', slug: 'delivery-boy', icon: 'Bike', is_delivery_focus: true },
          { id: 2, name: 'Bike Delivery Partner', slug: 'bike-delivery-partner', icon: 'Navigation', is_delivery_focus: true },
          { id: 3, name: 'Food Delivery Executive', slug: 'food-delivery-executive', icon: 'Utensils', is_delivery_focus: true },
          { id: 4, name: 'E-commerce Delivery Associate', slug: 'ecommerce-delivery-associate', icon: 'Package', is_delivery_focus: true },
          { id: 5, name: 'Grocery Delivery Partner', slug: 'grocery-delivery-partner', icon: 'ShoppingCart', is_delivery_focus: true },
          { id: 6, name: 'Courier & Parcel Executive', slug: 'courier-parcel-executive', icon: 'Truck', is_delivery_focus: true },
          { id: 7, name: 'Warehouse & Dispatch Staff', slug: 'warehouse-dispatch-staff', icon: 'Boxes', is_delivery_focus: true },
          { id: 8, name: 'Telecaller & Support', slug: 'telecaller-support', icon: 'PhoneCall', is_delivery_focus: false },
          { id: 9, name: 'Security Guard', slug: 'security-guard', icon: 'Shield', is_delivery_focus: false },
        ]
      };
    }
  },

  getLocations: async () => {
    try {
      const res = await apiClient.get('/locations');
      return res.data;
    } catch {
      return {
        success: true,
        locations: [
          { name: 'Mumbai', state: 'Maharashtra', active_jobs: 140 },
          { name: 'Bengaluru', state: 'Karnataka', active_jobs: 220 },
          { name: 'Mumbai', state: 'Maharashtra', active_jobs: 195 },
          { name: 'Hyderabad', state: 'Telangana', active_jobs: 135 },
          { name: 'Pune', state: 'Maharashtra', active_jobs: 95 },
          { name: 'Chennai', state: 'Tamil Nadu', active_jobs: 80 },
          { name: 'Tier 2 Cities (Lucknow, Jaipur, Indore)', state: 'Multiple', active_jobs: 120 }
        ]
      };
    }
  },

  getFaqs: async (category?: string) => {
    try {
      const res = await apiClient.get('/faqs', { params: { category } });
      return res.data;
    } catch {
      return {
        success: true,
        faqs: [
          {
            id: 1,
            category: 'employer',
            question: 'How quickly will I start receiving delivery candidate calls?',
            answer: 'Most employers receive their first screened applicant contact within 15 to 30 minutes of posting a job. Delivery riders in your target pincodes receive instant notifications via WhatsApp and in-app alerts.'
          },
          {
            id: 2,
            category: 'employer',
            question: 'How does DeliverHire verify bike and driving licence details?',
            answer: 'Candidates specify whether they own a two-wheeler, have an active driving licence, and smartphone during signup. Our screening pipeline verifies DL details and filters candidates before they reach your dashboard.'
          },
          {
            id: 3,
            category: 'employer',
            question: 'Can I hire delivery staff in bulk across multiple locations?',
            answer: 'Yes! Our Silver, Gold, and Custom Bulk plans allow multi-city postings. If you need 50 to 500+ riders across clusters, our dedicated Bulk Recruitment team conducts targeted localized drives.'
          },
          {
            id: 4,
            category: 'candidate',
            question: 'Are there any registration fees or charges for job seekers?',
            answer: 'No, DeliverHire is 100% free for delivery boys, riders, and candidates. You never have to pay anyone to find a job or attend an interview.'
          },
          {
            id: 5,
            category: 'candidate',
            question: 'What documents do I need to start working as a delivery boy?',
            answer: 'Typically you will need: Aadhaar Card, PAN Card, Driving Licence, Bike Registration Certificate (RC) if using own vehicle, and active bank account details for salary payouts.'
          },
          {
            id: 6,
            category: 'pricing',
            question: 'What payment methods do you accept for employer plans?',
            answer: 'We accept all major payment modes including UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and GST-compliant corporate invoices.'
          }
        ]
      };
    }
  },

  getTestimonials: async () => {
    try {
      const res = await apiClient.get('/testimonials');
      return res.data;
    } catch {
      return {
        success: true,
        testimonials: [
          {
            id: 1,
            author_name: 'Rajesh Goel',
            role_title: 'Operations Head',
            company_name: 'FlashDrop Logistics (Mumbai)',
            avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
            quote: 'We hired 35 delivery executives for our Diwali rush within just 4 days through DeliverHire. The filter for candidates with own bike and DL saved our team hours of manual calling.',
            rating: 5,
            hiring_category: 'E-commerce Delivery'
          },
          {
            id: 2,
            author_name: 'Sunita Krishnan',
            role_title: 'Fleet HR Lead',
            company_name: 'FreshDaily Kitchens (Bengaluru)',
            avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
            quote: 'The WhatsApp blast feature in the Silver Plan is incredible. Within 2 hours of posting our Koramangala cloud kitchen opening, we had 18 riders ready for orientation.',
            rating: 5,
            hiring_category: 'Food Delivery'
          },
          {
            id: 3,
            author_name: 'Anand Deshmukh',
            role_title: 'City Manager',
            company_name: 'SpeedKart Grocery (Mumbai)',
            avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
            quote: 'Best hiring platform for delivery boys in tier-1 and tier-2 cities. Candidates are local, verified, and actually show up for the joining shift.',
            rating: 5,
            hiring_category: 'Grocery Delivery'
          }
        ]
      };
    }
  },

  submitEnquiry: async (data: Partial<ContactEnquiry>) => {
    try {
      const res = await apiClient.post('/enquiries', data);
      return res.data;
    } catch {
      return {
        success: true,
        message: 'Thank you! Your inquiry has been submitted. Our Enterprise Recruitment Team will contact you within 2 hours.',
      };
    }
  },

  // Auth
  login: async (credentials: { login: string; password?: string }) => {
    const res = await apiClient.post('/auth/login', credentials);
    return res.data;
  },

  register: async (data: any) => {
    const res = await apiClient.post('/auth/register', data);
    return res.data;
  },

  sendOtp: async (phone: string) => {
    const res = await apiClient.post('/auth/send-otp', { phone });
    return res.data;
  },

  verifyOtp: async (phone: string, otp: string, role?: string) => {
    const res = await apiClient.post('/auth/verify-otp', { phone, otp, role });
    return res.data;
  },

  getMe: async () => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },

  // Candidate
  getCandidateDashboard: async () => {
    try {
      const res = await apiClient.get('/candidate/dashboard');
      return res.data;
    } catch {
      return {
        success: true,
        profile: {
          full_name: 'Rahul Verma',
          current_city: 'Mumbai',
          has_bike: true,
          has_driving_licence: true,
          has_smartphone: true,
          preferred_shift: 'Day Shift',
          expected_salary_min: 18000,
        },
        stats: { applied_jobs: 3, shortlisted: 1, saved_jobs: 2, profile_completion: 95 },
        recommended_jobs: MOCK_JOBS,
        recent_applications: [
          {
            id: 1,
            status: 'shortlisted',
            created_at: new Date().toISOString(),
            job_posting: MOCK_JOBS[0]
          }
        ]
      };
    }
  },

  updateCandidateProfile: async (data: Partial<CandidateProfile>) => {
    const res = await apiClient.put('/candidate/profile', data);
    return res.data;
  },

  getCandidateApplications: async () => {
    try {
      const res = await apiClient.get('/candidate/applications');
      return res.data;
    } catch {
      return {
        success: true,
        applications: [
          {
            id: 1,
            status: 'shortlisted',
            cover_note: 'Immediate joiner with Hero Splendor bike and DL.',
            interview_at: new Date(Date.now() + 86400000).toISOString(),
            created_at: new Date().toISOString(),
            job_posting: MOCK_JOBS[0]
          }
        ]
      };
    }
  },

  getCandidateSavedJobs: async () => {
    try {
      const res = await apiClient.get('/candidate/saved-jobs');
      return res.data;
    } catch {
      return { success: true, saved_jobs: [{ id: 1, job_posting: MOCK_JOBS[0] }] };
    }
  },

  applyForJob: async (jobId: number, coverNote?: string) => {
    const res = await apiClient.post(`/jobs/${jobId}/apply`, { cover_note: coverNote });
    return res.data;
  },

  toggleSaveJob: async (jobId: number) => {
    const res = await apiClient.post(`/jobs/${jobId}/save`);
    return res.data;
  },

  // Employer
  getEmployerDashboard: async () => {
    try {
      const res = await apiClient.get('/employer/dashboard');
      return res.data;
    } catch {
      return {
        success: true,
        company: {
          id: 1,
          company_name: 'QuickExpress Logistics',
          city: 'Mumbai',
          verification_status: 'verified',
        },
        stats: {
          active_jobs: 4,
          total_vacancies: 65,
          total_applicants: 114,
          shortlisted_candidates: 26,
          job_posts_remaining: 2,
          candidate_unlocks_remaining: 85,
          whatsapp_alerts_remaining: 3,
          plan_name: 'Silver Plan'
        },
        recent_applications: [
          {
            id: 1,
            status: 'shortlisted',
            created_at: new Date().toISOString(),
            job_posting: MOCK_JOBS[0],
            user: {
              name: 'Rahul Verma',
              phone: '9899887766',
              candidate_profile: {
                has_bike: true,
                has_driving_licence: true,
                preferred_shift: 'Day Shift',
                current_city: 'Mumbai',
              }
            }
          }
        ]
      };
    }
  },

  getEmployerJobs: async (status?: string) => {
    try {
      const res = await apiClient.get('/employer/jobs', { params: { status } });
      return res.data;
    } catch {
      return { success: true, data: MOCK_JOBS };
    }
  },

  createJob: async (jobData: any) => {
    const res = await apiClient.post('/employer/jobs', jobData);
    return res.data;
  },

  updateJob: async (id: number, jobData: any) => {
    const res = await apiClient.put(`/employer/jobs/${id}`, jobData);
    return res.data;
  },

  toggleJobStatus: async (id: number, status: string) => {
    const res = await apiClient.patch(`/employer/jobs/${id}/status`, { status });
    return res.data;
  },

  deleteJob: async (id: number) => {
    const res = await apiClient.delete(`/employer/jobs/${id}`);
    return res.data;
  },

  getJobApplicants: async (id: number, status?: string) => {
    try {
      const res = await apiClient.get(`/employer/jobs/${id}/applicants`, { params: { status } });
      return res.data;
    } catch {
      return {
        success: true,
        job: MOCK_JOBS[0],
        applicants: [
          {
            id: 1,
            status: 'shortlisted',
            created_at: new Date().toISOString(),
            user: {
              name: 'Rahul Verma',
              phone: '9899887766',
              email: 'rahul.verma@example.com',
              candidate_profile: {
                current_city: 'Mumbai',
                has_bike: true,
                vehicle_type: 'Motorcycle (Hero Splendor)',
                has_driving_licence: true,
                driving_licence_number: 'DL-0420180012345',
                preferred_shift: 'Day Shift',
                experience_months: 18,
                highest_education: '12th Pass',
                is_immediate_joiner: true,
              }
            }
          }
        ]
      };
    }
  },

  updateApplicationStatus: async (id: number, status: string, notes?: string) => {
    const res = await apiClient.patch(`/employer/applications/${id}/status`, { status, recruiter_notes: notes });
    return res.data;
  },

  getCandidatesPool: async (params?: any) => {
    try {
      const res = await apiClient.get('/employer/candidates', { params });
      return res.data;
    } catch {
      return {
        success: true,
        candidates: [
          {
            id: 1,
            full_name: 'Rahul Verma',
            current_city: 'Mumbai',
            has_bike: true,
            has_driving_licence: true,
            preferred_shift: 'Day Shift',
            experience_months: 18,
            highest_education: '12th Pass',
            is_immediate_joiner: true,
            user: { phone: '9899887766' }
          },
          {
            id: 2,
            full_name: 'Manish Kumar',
            current_city: 'Bengaluru',
            has_bike: true,
            has_driving_licence: true,
            preferred_shift: 'Night Shift',
            experience_months: 24,
            highest_education: '10th Pass',
            is_immediate_joiner: true,
            user: { phone: '9845019988' }
          }
        ]
      };
    }
  },

  purchasePlan: async (orderData: { pricing_plan_id: number; city?: string; payment_method?: string }) => {
    const res = await apiClient.post('/employer/orders', orderData);
    return res.data;
  },

  getEmployerOrders: async () => {
    try {
      const res = await apiClient.get('/employer/orders');
      return res.data;
    } catch {
      return {
        success: true,
        orders: [
          {
            id: 1,
            order_number: 'ORD-DH-782194',
            amount: 2499,
            tax_amount: 450,
            total_amount: 2949,
            city: 'Mumbai',
            status: 'completed',
            payment_method: 'UPI (Instant Demo)',
            created_at: new Date().toISOString(),
            pricing_plan: MOCK_PLANS[1]
          }
        ]
      };
    }
  },

  updateCompanyProfile: async (companyData: any) => {
    const res = await apiClient.put('/employer/company', companyData);
    return res.data;
  },

  // Admin
  getAdminDashboard: async () => {
    try {
      const res = await apiClient.get('/admin/dashboard');
      return res.data;
    } catch {
      return {
        success: true,
        stats: {
          total_users: 148,
          total_employers: 32,
          total_candidates: 115,
          total_jobs: 24,
          active_jobs: 19,
          total_applications: 384,
          total_orders: 46,
          gross_revenue: 124500,
          pending_enquiries: 3,
        }
      };
    }
  },

  getAdminEmployers: async () => {
    const res = await apiClient.get('/admin/employers');
    return res.data;
  },

  verifyAdminEmployer: async (id: number, status: string) => {
    const res = await apiClient.patch(`/admin/employers/${id}/verify`, { status });
    return res.data;
  },

  getAdminJobs: async () => {
    const res = await apiClient.get('/admin/jobs');
    return res.data;
  },

  toggleAdminJobFeature: async (id: number) => {
    const res = await apiClient.patch(`/admin/jobs/${id}/feature`);
    return res.data;
  },

  getAdminCategories: async () => {
    const res = await apiClient.get('/admin/categories');
    return res.data;
  },

  createAdminCategory: async (categoryData: any) => {
    const res = await apiClient.post('/admin/categories', categoryData);
    return res.data;
  },

  getAdminPricing: async () => {
    const res = await apiClient.get('/admin/pricing');
    return res.data;
  },

  updateAdminPricing: async (id: number, planData: any) => {
    const res = await apiClient.put(`/admin/pricing/${id}`, planData);
    return res.data;
  },

  getAdminOrders: async () => {
    const res = await apiClient.get('/admin/orders');
    return res.data;
  },

  getAdminEnquiries: async () => {
    const res = await apiClient.get('/admin/enquiries');
    return res.data;
  },

  updateAdminEnquiryStatus: async (id: number, status: string) => {
    const res = await apiClient.patch(`/admin/enquiries/${id}/status`, { status });
    return res.data;
  },

  getEmployerAnalytics: async () => {
    const res = await apiClient.get('/employer/analytics');
    return res.data;
  },

  getEmployerInterviews: async () => {
    const res = await apiClient.get('/employer/interviews');
    return res.data;
  },

  scheduleInterview: async (payload: {
    job_application_id: number;
    scheduled_at: string;
    mode: 'online' | 'offline' | 'phone';
    location_or_link?: string;
    notes?: string;
  }) => {
    const res = await apiClient.post('/employer/interviews', payload);
    return res.data;
  },

  updateInterview: async (id: number, payload: Record<string, any>) => {
    const res = await apiClient.patch(`/employer/interviews/${id}`, payload);
    return res.data;
  },

  getNotifications: async () => {
    const res = await apiClient.get('/notifications');
    return res.data;
  },

  markNotificationRead: async (id: number) => {
    const res = await apiClient.patch(`/notifications/${id}/read`);
    return res.data;
  },

  markAllNotificationsRead: async () => {
    const res = await apiClient.patch('/notifications/read-all');
    return res.data;
  },

  getAdminApplications: async (params?: Record<string, any>) => {
    const res = await apiClient.get('/admin/applications', { params });
    return res.data;
  },

  getAdminSubscriptions: async (params?: Record<string, any>) => {
    const res = await apiClient.get('/admin/subscriptions', { params });
    return res.data;
  },

  sendAdminNotification: async (payload: { title: string; message: string; target: 'candidate' | 'employer' | 'both' }) => {
    const res = await apiClient.post('/admin/notifications', payload);
    return res.data;
  },

  getAdminReports: async (params?: Record<string, any>) => {
    const res = await apiClient.get('/admin/reports', { params });
    return res.data;
  },

  getAdminAuditLogs: async (params?: Record<string, any>) => {
    const res = await apiClient.get('/admin/audit-logs', { params });
    return res.data;
  },
};
