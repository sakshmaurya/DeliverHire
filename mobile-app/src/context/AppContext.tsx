import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppStep, MainTab, JobItem, UserProfile } from '../types';
import { MOCK_JOBS } from '../data/mockJobs';
import { MobileApi } from '../services/api';
import { Linking } from 'react-native';

interface AppContextType {
  currentStep: AppStep;
  setCurrentStep: (step: AppStep) => void;
  currentTab: MainTab;
  setCurrentTab: (tab: MainTab) => void;
  selectedState: string;
  setSelectedState: (st: string) => void;
  locality: string;
  setLocality: (loc: string) => void;
  jobs: JobItem[];
  appliedJobIds: string[];
  savedJobIds: string[];
  userProfile: UserProfile;
  updateUserProfile: (data: Partial<UserProfile>) => void;
  selectedJob: JobItem | null;
  setSelectedJob: (job: JobItem | null) => void;
  callHr: (job: JobItem) => void;
  chatWhatsapp: (job: JobItem) => void;
  toggleSaveJob: (jobId: string) => void;
  applyForJob: (job: JobItem) => Promise<void>;
  roleLookingFor: 'job' | 'hire';
  setRoleLookingFor: (val: 'job' | 'hire') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (val: boolean) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedJobType: string;
  setSelectedJobType: (type: string) => void;
  selectedSalary: string;
  setSelectedSalary: (sal: string) => void;
  selectedEducation: string;
  setSelectedEducation: (edu: string) => void;
  selectedExperience: string;
  setSelectedExperience: (exp: string) => void;
  selectedFreshness: string;
  setSelectedFreshness: (fresh: string) => void;
  postJob: (job: Partial<JobItem>) => Promise<void>;
  resetOnboarding: () => void;
  refreshJobs: () => Promise<void>;
  isLoadingJobs: boolean;
}

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  phone: '',
  age: 0,
  gender: '',
  education: '',
  course: '',
  experience: '',
  currentRole: '',
  locality: '',
  state: '',
  jobRoles: [],
  skills: [],
  hasBike: true,
  hasDrivingLicence: true,
  hasSmartphone: true,
  resumeName: undefined,
  isRegistered: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState<AppStep>('splash');
  const [currentTab, setCurrentTab] = useState<MainTab>('jobs');
  const [selectedState, setSelectedState] = useState<string>('Delhi-NCR');
  const [locality, setLocality] = useState<string>('A-Block Ashok Nagar, New Delhi');
  const [jobs, setJobs] = useState<JobItem[]>(MOCK_JOBS);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [roleLookingFor, setRoleLookingFor] = useState<'job' | 'hire'>('job');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoadingJobs, setIsLoadingJobs] = useState<boolean>(false);

  // Filters
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedJobType, setSelectedJobType] = useState('All');
  const [selectedSalary, setSelectedSalary] = useState('All');
  const [selectedEducation, setSelectedEducation] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');
  const [selectedFreshness, setSelectedFreshness] = useState('All');

  // Load live jobs on initial boot & when state/search changes
  const refreshJobs = async () => {
    setIsLoadingJobs(true);
    try {
      const fetched = await MobileApi.getJobs({
        search: searchQuery || undefined,
        city: selectedState === 'All' || selectedState === 'All India' ? 'All India' : selectedState,
      });
      if (fetched && fetched.length > 0) {
        setJobs(fetched);
      }
    } catch {
      // Keep existing jobs
    } finally {
      setIsLoadingJobs(false);
    }
  };

  useEffect(() => {
    refreshJobs();
    // Load local storage saved profile if available
    try {
      const cached = localStorage.getItem('deliverhire_user_profile');
      if (cached) {
        const parsed = JSON.parse(cached);
        setUserProfile((prev) => ({ ...prev, ...parsed }));
      }
      const cachedApplies = localStorage.getItem('deliverhire_applied_ids');
      if (cachedApplies) {
        setAppliedJobIds(JSON.parse(cachedApplies));
      }
      const cachedSaved = localStorage.getItem('deliverhire_saved_ids');
      if (cachedSaved) {
        setSavedJobIds(JSON.parse(cachedSaved));
      }
    } catch {}
  }, []);

  const updateUserProfile = (data: Partial<UserProfile>) => {
    setUserProfile((prev) => {
      const updated = { ...prev, ...data };
      try {
        localStorage.setItem('deliverhire_user_profile', JSON.stringify(updated));
        if (updated.phone) {
          const r = roleLookingFor || 'job';
          localStorage.setItem(`deliverhire_profile_${r}_${updated.phone}`, JSON.stringify(updated));
        }
      } catch {}
      return updated;
    });

    // Sync to backend asynchronously if user has registered
    if (data.name || data.locality || data.education) {
      MobileApi.updateCandidateProfile(data).catch(() => {});
    }
  };

  const applyForJob = async (job: JobItem) => {
    if (!appliedJobIds.includes(job.id)) {
      const next = [job.id, ...appliedJobIds];
      setAppliedJobIds(next);
      try {
        localStorage.setItem('deliverhire_applied_ids', JSON.stringify(next));
      } catch {}
    }
    // Call backend API
    MobileApi.applyJob(job.id).catch(() => {});
  };

  const callHr = (job: JobItem) => {
    applyForJob(job);
    const clean = job.phone.replace(/[^0-9]/g, '');
    Linking.openURL(`tel:${clean}`).catch(() => {
      window.location.href = `tel:${clean}`;
    });
  };

  const chatWhatsapp = (job: JobItem) => {
    applyForJob(job);
    const userName = userProfile.name ? userProfile.name : 'Candidate';
    const msg = encodeURIComponent(
      `Hello HR, I am interested in your "${job.title}" opening at ${job.company} posted on DeliverHire. My name is ${userName}.`
    );
    const waUrl = `https://wa.me/${job.whatsapp}?text=${msg}`;
    Linking.openURL(waUrl).catch(() => {
      window.open(waUrl, '_blank');
    });
  };

  const toggleSaveJob = (jobId: string) => {
    let next: string[];
    if (savedJobIds.includes(jobId)) {
      next = savedJobIds.filter((id) => id !== jobId);
    } else {
      next = [...savedJobIds, jobId];
    }
    setSavedJobIds(next);
    try {
      localStorage.setItem('deliverhire_saved_ids', JSON.stringify(next));
    } catch {}
    MobileApi.toggleSaveJob(jobId).catch(() => {});
  };

  const postJob = async (data: Partial<JobItem>) => {
    const newJob: JobItem = {
      id: `job-${Date.now()}`,
      title: data.title || 'Delivery Executive Opening',
      company: data.company || userProfile.name || 'Direct Fleet Employer',
      salary: data.salary || '₹18,000 - ₹28,000',
      location: data.location || locality,
      vacancies: data.vacancies || 5,
      category: data.category || 'Delivery',
      jobType: data.jobType || 'Full Time',
      thumbnail: '🛵',
      phone: userProfile.phone || '9811223344',
      whatsapp: `91${userProfile.phone || '9811223344'}`,
      isUrgent: true,
      fuelAllowance: '₹4/km fuel allowance included',
      incentives: 'Up to ₹5,000 attendance bonus',
      twoWheelerRequired: true,
      dlRequired: true,
    };

    setJobs((prev) => [newJob, ...prev]);
    setCurrentTab('jobs');

    // Async persist to Laravel backend
    MobileApi.postEmployerJob({
      title: newJob.title,
      company: newJob.company,
      location: newJob.location,
      vacancies: newJob.vacancies,
      phone: newJob.phone,
      whatsapp: newJob.whatsapp,
    }).catch(() => {});
  };

  const resetOnboarding = () => {
    setCurrentStep('splash');
  };

  return (
    <AppContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        currentTab,
        setCurrentTab,
        selectedState,
        setSelectedState,
        locality,
        setLocality,
        jobs,
        appliedJobIds,
        savedJobIds,
        userProfile,
        updateUserProfile,
        selectedJob,
        setSelectedJob,
        callHr,
        chatWhatsapp,
        toggleSaveJob,
        applyForJob,
        roleLookingFor,
        setRoleLookingFor,
        searchQuery,
        setSearchQuery,
        isFilterOpen,
        setIsFilterOpen,
        selectedCategory,
        setSelectedCategory,
        selectedJobType,
        setSelectedJobType,
        selectedSalary,
        setSelectedSalary,
        selectedEducation,
        setSelectedEducation,
        selectedExperience,
        setSelectedExperience,
        selectedFreshness,
        setSelectedFreshness,
        postJob,
        resetOnboarding,
        refreshJobs,
        isLoadingJobs,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
