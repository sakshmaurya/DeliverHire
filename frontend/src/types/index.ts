export type UserRole = 'admin' | 'employer' | 'candidate';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  is_verified: boolean;
  avatar_url?: string;
  company?: Company;
  candidate_profile?: CandidateProfile;
  subscription?: Subscription;
}

export interface Company {
  id: number;
  user_id: number;
  company_name: string;
  slug: string;
  industry: string;
  website?: string;
  logo_url?: string;
  city: string;
  state: string;
  address?: string;
  gstin?: string;
  pan?: string;
  verification_status: 'pending' | 'verified' | 'rejected';
  active_jobs_count: number;
}

export interface CandidateProfile {
  id: number;
  user_id: number;
  full_name: string;
  alternate_phone?: string;
  gender?: string;
  date_of_birth?: string;
  current_city: string;
  preferred_locality?: string;
  highest_education: string;
  experience_months: number;
  has_bike: boolean;
  vehicle_type: string;
  has_driving_licence: boolean;
  driving_licence_number?: string;
  has_smartphone: boolean;
  preferred_shift: string;
  expected_salary_min: number;
  is_immediate_joiner: boolean;
  preferred_categories?: string;
  resume_path?: string;
  bio?: string;
}

export interface JobCategory {
  id: number;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  is_delivery_focus: boolean;
  is_active: boolean;
  display_order: number;
  subcategories?: JobSubcategory[];
}

export interface JobSubcategory {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description?: string;
}

export interface JobPosting {
  id: number;
  company_id: number;
  category_id: number;
  subcategory_id?: number;
  title: string;
  slug: string;
  description: string;
  vacancies: number;
  city: string;
  area_locality: string;
  pincode?: string;
  salary_type: 'monthly' | 'per_delivery' | 'hourly';
  min_salary: number;
  max_salary: number;
  per_delivery_amount?: number;
  fuel_allowance_details?: string;
  incentives_details?: string;
  employment_type: string;
  shift_type: string;
  working_hours: string;
  weekly_off_days: string;
  min_experience: string;
  min_education: string;
  two_wheeler_required: boolean;
  driving_licence_required: boolean;
  vehicle_ownership: string;
  smartphone_required: boolean;
  joining_timeline: string;
  contact_person?: string;
  contact_phone?: string;
  contact_whatsapp?: string;
  status: 'draft' | 'active' | 'paused' | 'closed' | 'expired';
  is_featured: boolean;
  featured_until?: string;
  views_count: number;
  applications_count: number;
  created_at: string;
  company?: Company;
  category?: JobCategory;
  subcategory?: JobSubcategory;
}

export interface JobApplication {
  id: number;
  job_posting_id: number;
  user_id: number;
  status: 'applied' | 'viewed' | 'shortlisted' | 'interview_scheduled' | 'rejected' | 'hired';
  cover_note?: string;
  recruiter_notes?: string;
  interview_at?: string;
  created_at: string;
  job_posting?: JobPosting;
  user?: User;
}

export interface PricingPlan {
  id: number;
  name: string;
  slug: string;
  tier: 'basic' | 'silver' | 'gold' | 'custom';
  price: number;
  original_price?: number;
  discount_percent?: number;
  validity_days: number;
  job_posts_count: number;
  candidate_unlocks: number;
  whatsapp_alerts_count: number;
  top_featured_days: number;
  unlimited_applications: boolean;
  is_popular: boolean;
  features: string[];
}

export interface Order {
  id: number;
  user_id: number;
  pricing_plan_id?: number;
  order_number: string;
  amount: number;
  discount_amount: number;
  tax_amount: number;
  total_amount: number;
  city: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  payment_method: string;
  transaction_id?: string;
  created_at: string;
  pricing_plan?: PricingPlan;
  user?: User;
}

export interface Subscription {
  id: number;
  user_id: number;
  pricing_plan_id: number;
  job_posts_remaining: number;
  candidate_unlocks_remaining: number;
  whatsapp_alerts_remaining: number;
  starts_at: string;
  expires_at: string;
  status: 'active' | 'expired' | 'exhausted';
  pricing_plan?: PricingPlan;
}

export interface Testimonial {
  id: number;
  author_name: string;
  role_title: string;
  company_name: string;
  avatar_url?: string;
  quote: string;
  rating: number;
  hiring_category: string;
}

export interface FAQ {
  id: number;
  category: 'employer' | 'candidate' | 'pricing' | 'general';
  question: string;
  answer: string;
}

export interface ContactEnquiry {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  company_name?: string;
  city?: string;
  enquiry_type: string;
  hiring_volume?: number;
  message: string;
  status: 'new' | 'contacted' | 'resolved';
  created_at: string;
}

