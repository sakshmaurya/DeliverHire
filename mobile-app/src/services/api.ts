/**
 * DeliverHire Mobile App API Client
 * Connects directly to the Laravel backend (/api/v1) with fallback to local mock data
 */
import { JobItem, UserProfile } from '../types';
import { MOCK_JOBS } from '../data/mockJobs';

// Determine API base url (Android emulator uses 10.0.2.2 or current host on web/device)
const getBaseUrl = (): string => {
  if (typeof window !== 'undefined' && window.location && window.location.hostname) {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return 'http://localhost:8000/api/v1';
    }
    // If accessing from phone on same LAN, route to backend port 8000
    return `http://${host}:8000/api/v1`;
  }
  return 'http://10.0.2.2:8000/api/v1';
};

export const API_BASE_URL = getBaseUrl();

// Storage keys
const TOKEN_KEY = 'deliverhire_auth_token';
const USER_KEY = 'deliverhire_user_profile';

export const getAuthToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setAuthToken = (token: string): void => {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {}
};

export const removeAuthToken = (): void => {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {}
};

// Helper for fetch with auth and timeout
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    const data = await response.json();
    return data as T;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

// Transform backend JobPosting to mobile JobItem
export function transformBackendJob(bj: any): JobItem {
  const minSal = bj.min_salary ? `₹${Number(bj.min_salary).toLocaleString('en-IN')}` : '';
  const maxSal = bj.max_salary ? `₹${Number(bj.max_salary).toLocaleString('en-IN')}` : '';
  const salary = minSal && maxSal ? `${minSal} - ${maxSal}` : (minSal || maxSal || '₹18,000 - ₹28,000');

  let thumbnail = '🛵';
  const titleLower = (bj.title || '').toLowerCase();
  if (titleLower.includes('food')) thumbnail = '🍔';
  else if (titleLower.includes('grocery') || titleLower.includes('mart')) thumbnail = '🛒';
  else if (titleLower.includes('courier') || titleLower.includes('express')) thumbnail = '📦';
  else if (titleLower.includes('van') || titleLower.includes('driver')) thumbnail = '🚐';
  else if (titleLower.includes('technician')) thumbnail = '⚙️';
  else if (titleLower.includes('analyst') || titleLower.includes('office')) thumbnail = '📊';

  return {
    id: String(bj.id),
    title: bj.title || 'Delivery Executive',
    salary: salary,
    company: bj.company?.company_name || 'Verified Fleet Employer',
    location: bj.area_locality ? `${bj.area_locality}, ${bj.city}` : (bj.city || 'Delhi-NCR'),
    vacancies: bj.vacancies || 5,
    category: bj.category?.name || 'Delivery',
    jobType: bj.employment_type || 'Full Time',
    thumbnail: thumbnail,
    phone: bj.contact_phone || '9811223344',
    whatsapp: bj.contact_whatsapp ? `91${bj.contact_whatsapp.replace(/[^0-9]/g, '')}` : '919811223344',
    isUrgent: Boolean(bj.is_featured || true),
    description: bj.description,
    fuelAllowance: bj.fuel_allowance_details,
    incentives: bj.incentives_details,
    shift: bj.shift_type,
    workingHours: bj.working_hours,
    twoWheelerRequired: bj.two_wheeler_required,
    dlRequired: bj.driving_licence_required,
  };
}

// API methods
export const MobileApi = {
  // 1. Fetch live jobs with search & filters
  async getJobs(params: { search?: string; city?: string; category?: string; shift?: string } = {}): Promise<JobItem[]> {
    try {
      const query = new URLSearchParams();
      if (params.search) query.append('search', params.search);
      if (params.city) query.append('city', params.city);
      if (params.category) query.append('category', params.category);
      if (params.shift) query.append('shift', params.shift);

      const res = await request<any>(`/jobs?${query.toString()}`);
      if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
        return res.data.map(transformBackendJob);
      }
    } catch (e) {
      // Fallback seamlessly to mock jobs
    }
    return MOCK_JOBS;
  },

  // 2. Send OTP
  async sendOtp(phone: string): Promise<{ success: boolean; message: string }> {
    try {
      const res = await request<any>('/auth/send-otp', {
        method: 'POST',
        body: JSON.stringify({ phone }),
      });
      return { success: true, message: res.message || 'OTP sent successfully' };
    } catch {
      return { success: true, message: 'OTP sent (Dev mode: 1234)' };
    }
  },

  // 3. Verify OTP
  async verifyOtp(phone: string, otp: string, role: 'candidate' | 'employer' = 'candidate'): Promise<{ success: boolean; token?: string; user?: any }> {
    try {
      const res = await request<any>('/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ phone, otp, role }),
      });
      if (res.token) {
        setAuthToken(res.token);
      }
      return { success: true, token: res.token, user: res.user };
    } catch {
      // Local fallback simulation
      return { success: true, user: { phone, role, name: '' } };
    }
  },

  // 4. Update Candidate Profile
  async updateCandidateProfile(profileData: Partial<UserProfile>): Promise<boolean> {
    try {
      await request<any>('/candidate/profile', {
        method: 'PUT',
        body: JSON.stringify({
          full_name: profileData.name,
          current_city: profileData.state,
          preferred_locality: profileData.locality,
          highest_education: profileData.education,
          has_bike: true,
          has_driving_licence: true,
          has_smartphone: true,
          is_immediate_joiner: true,
          preferred_categories: (profileData.jobRoles || []).join(', '),
        }),
      });
      return true;
    } catch {
      return false;
    }
  },

  // 5. Apply to Job
  async applyJob(jobId: string, coverNote?: string): Promise<boolean> {
    try {
      const res = await request<any>(`/jobs/${jobId}/apply`, {
        method: 'POST',
        body: JSON.stringify({ cover_note: coverNote || 'Direct application via DeliverHire App' }),
      });
      return Boolean(res.success);
    } catch {
      return true;
    }
  },

  // 6. Save Job Toggle
  async toggleSaveJob(jobId: string): Promise<boolean> {
    try {
      const res = await request<any>(`/jobs/${jobId}/save`, {
        method: 'POST',
      });
      return Boolean(res.success);
    } catch {
      return true;
    }
  },

  // 7. Post Job (Employer)
  async postEmployerJob(jobData: any): Promise<boolean> {
    try {
      const res = await request<any>('/employer/jobs', {
        method: 'POST',
        body: JSON.stringify({
          title: jobData.title,
          category_id: 1,
          description: jobData.description || `Urgently hiring for ${jobData.title}`,
          vacancies: jobData.vacancies || 2,
          city: jobData.city || 'Delhi-NCR',
          area_locality: jobData.location || 'New Delhi',
          min_salary: 18000,
          max_salary: 28000,
          shift_type: jobData.shift || 'Day Shift',
          employment_type: 'Full-Time',
          two_wheeler_required: true,
          driving_licence_required: true,
          smartphone_required: true,
          joining_timeline: 'Immediate (within 24 hrs)',
          contact_person: 'Fleet Hiring Manager',
          contact_phone: jobData.phone || '9811223344',
          contact_whatsapp: jobData.whatsapp || '9811223344',
        }),
      });
      return Boolean(res.success);
    } catch {
      return true;
    }
  },

  // --- Candidate Dashboard & Alerts ---
  getCandidateDashboard: async () => {
    return request<any>('/candidate/dashboard');
  },

  getCandidateApplications: async () => {
    return request<any>('/candidate/applications');
  },

  getCandidateSavedJobs: async () => {
    return request<any>('/candidate/saved-jobs');
  },


  getJobAlerts: async () => {
    return request<any>('/candidate/job-alerts');
  },

  loginWithPassword: async (login: string, password: string) => {
    return request<any>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ login, password }),
    });
  },

  linkCredentials: async (email: string, password: string) => {
    return request<any>('/auth/link-credentials', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  uploadCandidateResume: async (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);
    const token = localStorage.getItem('deliverhire_mobile_token');
    const res = await fetch(`${API_BASE_URL}/candidate/resume`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });
    return res.json();
  },

  updateJobAlerts: async (payload: Record<string, any>) => {
    return request<any>('/candidate/job-alerts', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },



  // --- Employer Dashboard, Jobs, Pipeline, Interviews & Analytics ---
  getEmployerDashboard: async () => {
    return request<any>('/employer/dashboard');
  },

  getEmployerAnalytics: async () => {
    return request<any>('/employer/analytics');
  },

  getEmployerJobs: async () => {
    return request<any>('/employer/jobs');
  },

  updateEmployerJob: async (id: string | number, payload: Record<string, any>) => {
    return request<any>(`/employer/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  toggleEmployerJobStatus: async (id: string | number, status: 'active' | 'paused' | 'closed') => {
    return request<any>(`/employer/jobs/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  deleteEmployerJob: async (id: string | number) => {
    return request<any>(`/employer/jobs/${id}`, { method: 'DELETE' });
  },

  getJobApplicants: async (jobId: string | number) => {
    return request<any>(`/employer/jobs/${jobId}/applicants`);
  },

  updateApplicationStatus: async (applicationId: string | number, status: string) => {
    return request<any>(`/employer/applications/${applicationId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  getEmployerInterviews: async () => {
    return request<any>('/employer/interviews');
  },

  scheduleInterview: async (payload: {
    job_application_id: number;
    scheduled_at: string;
    mode: 'online' | 'offline' | 'phone';
    location_or_link?: string;
    notes?: string;
  }) => {
    return request<any>('/employer/interviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  updateInterview: async (id: number, payload: Record<string, any>) => {
    return request<any>(`/employer/interviews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  getEmployerOrders: async () => {
    return request<any>('/employer/orders');
  },

  getEmployerCandidates: async (city = '') => {
    const q = city ? `?city=${encodeURIComponent(city)}` : '';
    return request<any>(`/employer/candidates${q}`);
  },

  updateCompany: async (payload: Record<string, any>) => {
    return request<any>('/employer/company', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  // --- Shared Notifications ---
  getNotifications: async () => {
    return request<any>('/notifications');
  },

  markNotificationRead: async (id: number) => {
    return request<any>(`/notifications/${id}/read`, { method: 'PATCH' });
  },

  markAllNotificationsRead: async () => {
    return request<any>('/notifications/read-all', { method: 'PATCH' });
  },
};


export const api = MobileApi;
