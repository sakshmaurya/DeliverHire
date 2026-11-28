export type AppStep =
  | 'splash'
  | 'notification_prompt'
  | 'state_select'
  | 'select_locality'
  | 'otp_login'
  | 'otp_verify'
  | 'role_select'
  | 'onboarding_profile'
  | 'recruiter_dashboard'
  | 'employer_full_dashboard'
  | 'post_job'
  | 'notifications'
  | 'main';

export type MainTab = 'jobs' | 'applies' | 'saved' | 'profile' | 'menu';

export interface StateItem {
  id: string;
  name: string;
  iconImage: string;
}

export interface JobItem {
  id: string;
  title: string;
  salary: string;
  company: string;
  location: string;
  vacancies: number;
  category: string;
  jobType: string;
  thumbnail: string;
  phone: string;
  whatsapp: string;
  isUrgent?: boolean;
  description?: string;
  fuelAllowance?: string;
  incentives?: string;
  shift?: string;
  workingHours?: string;
  twoWheelerRequired?: boolean;
  dlRequired?: boolean;
}

export interface UserProfile {
  name: string;
  phone: string;
  age: number;
  gender: string;
  education: string;
  course: string;
  courseCompletedYear?: string;
  instituteName?: string;
  isFresher?: boolean;
  experience: string;
  currentRole: string;
  locality: string;
  state: string;
  jobRoles: string[];
  skills: string[];
  resumeName?: string;
  hasBike?: boolean;
  hasDrivingLicence?: boolean;
  hasSmartphone?: boolean;
  isRegistered?: boolean;
}
