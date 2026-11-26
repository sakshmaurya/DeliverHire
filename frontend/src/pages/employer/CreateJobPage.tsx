import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import {
  Sun,
  Moon,
  Clock,
  MapPin,
  Building2,
  Home,
  Factory,
  Check,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Phone,
  MessageCircle,
  HelpCircle,
  CheckCircle2,
  Briefcase
} from 'lucide-react';

const JOB_TITLES = [
  'Delivery Partner / Rider',
  'Bike Delivery Executive',
  'Courier Delivery Boy',
  'Food & Grocery Delivery Rider',
  'Warehouse Executive / Picker',
  'Mechanical Technician',
  'Business Analyst',
  'Sales Executive',
  'Telecaller / BPO',
  'Office Assistant / Peon',
  'Driver / Chauffeur',
  'Security Guard',
  'Accountant',
  'Retail Store Staff',
];

const EDUCATION_REQUIREMENTS = [
  '10th',
  '12th',
  'Diploma/ITI',
  'Graduate',
  'Post Graduate',
];

const EXPERIENCE_OPTIONS = [
  'Less than 1 year',
  '1-3 Years',
  '3-5 Years',
  '5-10 Years',
  '10+ Years',
  'Any Experience',
];

const POPULAR_SKILLS = [
  'Two-Wheeler Driving',
  'Valid Driving Licence',
  'Local Route Familiarity',
  'Smartphone Operation',
  'Good Communication',
  'Basic English Reading',
  'Customer Support',
  'Stock Handling',
];

export const CreateJobPage: React.FC = () => {
  const navigate = useNavigate();

  // Wizard Step (1: Job details, 2: Candidate Requirements)
  const [activeStep, setActiveStep] = useState<1 | 2>(1);

  // Step 1: Job Details State
  const [companyName, setCompanyName] = useState('DeliverHire Partner');
  const [jobTitle, setJobTitle] = useState('Delivery Partner / Rider');
  const [showJobDescription, setShowJobDescription] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [openings, setOpenings] = useState('10');
  const [minSalary, setMinSalary] = useState('18000');
  const [maxSalary, setMaxSalary] = useState('26000');
  const [jobShift, setJobShift] = useState<'Day Shift' | 'Night Shift' | 'Any shift'>('Day Shift');
  const [jobType, setJobType] = useState<'Field Job' | 'Office Job' | 'Work From Home' | 'Industry Job'>('Field Job');
  const [candidateRadius, setCandidateRadius] = useState<'Same District' | 'Across State'>('Same District');
  const [chargeFee, setChargeFee] = useState<'Yes' | 'No'>('No');

  // Step 2: Candidate Requirements State
  const [minEducation, setMinEducation] = useState('10th');
  const [experienceReq, setExperienceReq] = useState('Less than 1 year');
  const [preferredGender, setPreferredGender] = useState<'Male' | 'Female' | 'Any Gender'>('Any Gender');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Two-Wheeler Driving',
    'Valid Driving Licence',
  ]);
  const [candidateContactChannel, setCandidateContactChannel] = useState<'Calls only' | 'Calls and Whatsapp' | 'Apply only'>('Calls and Whatsapp');
  const [agreedTerms, setAgreedTerms] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleNextStep = () => {
    if (!companyName.trim()) {
      setError('Please enter company name');
      return;
    }
    if (!jobTitle) {
      setError('Please select a job title');
      return;
    }
    if (!openings) {
      setError('Please specify number of openings');
      return;
    }
    setError('');
    setActiveStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedTerms) {
      setError('Please accept terms and conditions');
      return;
    }
    setIsSubmitting(true);
    setError('');

    try {
      await api.createJob({
        title: jobTitle,
        category_id: 1,
        company_name: companyName,
        description: jobDescription || `Urgently hiring ${jobTitle} at ${companyName}. Immediate joining with attractive incentives and fuel allowance.`,
        city: 'Delhi-NCR',
        area_locality: 'Connaught Place / Hub Area',
        vacancies: parseInt(openings) || 5,
        min_salary: parseInt(minSalary) || 15000,
        max_salary: parseInt(maxSalary) || 25000,
        salary_type: 'monthly',
        employment_type: jobType === 'Field Job' ? 'Full-Time' : jobType,
        shift_type: jobShift,
        min_education: minEducation,
        min_experience: experienceReq,
        two_wheeler_required: true,
        driving_licence_required: true,
        status: 'active',
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/employer/dashboard');
      }, 1200);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to publish job. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto py-4 sm:py-6 px-4">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <button
              onClick={() => (activeStep === 2 ? setActiveStep(1) : navigate(-1))}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">Post a Job</h1>
          </div>
          <button
            onClick={() => navigate('/employer/dashboard')}
            className="text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
          >
            Go to dashboard
          </button>
        </div>

        {/* 2-Step Progress Indicator (Exact DeliverHire App Design) */}
        <div className="py-6 flex items-center justify-between relative">
          <div className="flex-1 flex flex-col items-center relative z-10">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-sm transition-all ${
                activeStep === 1
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-emerald-500 text-white'
              }`}
            >
              {activeStep > 1 ? <Check className="w-5 h-5 stroke-[3]" /> : '1'}
            </div>
            <span
              className={`text-xs mt-1.5 font-bold ${
                activeStep === 1 ? 'text-orange-600' : 'text-slate-500'
              }`}
            >
              Job details
            </span>
          </div>

          {/* Progress bar line */}
          <div className="flex-1 h-1 bg-slate-200 -mx-6 relative top-[-10px] z-0">
            <div
              className={`h-full bg-orange-500 transition-all duration-300 ${
                activeStep === 2 ? 'w-full' : 'w-0'
              }`}
            />
          </div>

          <div className="flex-1 flex flex-col items-center relative z-10">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-sm transition-all ${
                activeStep === 2
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-slate-100 text-slate-400 border border-slate-200'
              }`}
            >
              2
            </div>
            <span
              className={`text-xs mt-1.5 font-bold ${
                activeStep === 2 ? 'text-orange-600' : 'text-slate-400'
              }`}
            >
              Candidate Requirement
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
            <span>⚠</span>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Job created successfully! Redirecting to dashboard...</span>
          </div>
        )}

        {/* STEP 1: JOB DETAILS */}
        {activeStep === 1 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-base font-black text-slate-900">About the Job</h2>

            {/* Company Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Zomato Fleet Partner, Shadowfax Hub"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
              />
            </div>

            {/* Select Job Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Select Job title</label>
              <select
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition bg-white"
              >
                {JOB_TITLES.map((title) => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
              </select>
            </div>

            {/* Job Description Toggle */}
            <div>
              {!showJobDescription ? (
                <button
                  type="button"
                  onClick={() => setShowJobDescription(true)}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1.5"
                >
                  <span>+ Add job description</span>
                  <span className="text-slate-400 font-normal">(Optional)</span>
                </button>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Job Description</label>
                  <textarea
                    rows={4}
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Explain roles, fuel perks, incentives, shift timings..."
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                  />
                </div>
              )}
            </div>

            {/* Number of openings */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Number of openings</label>
              <input
                type="number"
                value={openings}
                onChange={(e) => setOpenings(e.target.value)}
                placeholder="Enter number of openings"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
              />
            </div>

            {/* Monthly Income */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Monthly income</label>
              <div className="grid grid-cols-2 gap-3 items-center">
                <input
                  type="number"
                  value={minSalary}
                  onChange={(e) => setMinSalary(e.target.value)}
                  placeholder="Min salary (₹)"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                />
                <input
                  type="number"
                  value={maxSalary}
                  onChange={(e) => setMaxSalary(e.target.value)}
                  placeholder="Max salary (₹)"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                />
              </div>
            </div>

            {/* Job Shift */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Job shift</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Day Shift', icon: Sun },
                  { label: 'Night Shift', icon: Moon },
                  { label: 'Any shift', icon: Clock },
                ].map((shift) => {
                  const Icon = shift.icon;
                  const isSelected = jobShift === shift.label;
                  return (
                    <button
                      key={shift.label}
                      type="button"
                      onClick={() => setJobShift(shift.label as any)}
                      className={`py-3 px-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                        isSelected
                          ? 'border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/25'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{shift.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Job Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Job type</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: 'Field Job', icon: MapPin },
                  { label: 'Office Job', icon: Building2 },
                  { label: 'Work From Home', icon: Home },
                  { label: 'Industry Job', icon: Factory },
                ].map((type) => {
                  const Icon = type.icon;
                  const isSelected = jobType === type.label;
                  return (
                    <button
                      key={type.label}
                      type="button"
                      onClick={() => setJobType(type.label as any)}
                      className={`py-3 px-2 rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        isSelected
                          ? 'border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/25'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Where do you want candidates from */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Where do you want candidates from?</label>
              <div className="grid grid-cols-2 gap-3 p-1 bg-slate-100 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setCandidateRadius('Same District')}
                  className={`py-2.5 text-xs font-bold rounded-xl transition ${
                    candidateRadius === 'Same District'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  Same District
                </button>
                <button
                  type="button"
                  onClick={() => setCandidateRadius('Across State')}
                  className={`py-2.5 text-xs font-bold rounded-xl transition ${
                    candidateRadius === 'Across State'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  Across State
                </button>
              </div>
            </div>

            {/* Fee Radio */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">
                For this job, will you charge any fee from candidates
              </label>
              <div className="flex items-center gap-6">
                {['Yes', 'No'].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
                    <input
                      type="radio"
                      name="chargeFee"
                      checked={chargeFee === opt}
                      onChange={() => setChargeFee(opt as any)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500 border-slate-300"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 flex justify-between items-center border-t border-slate-100">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="px-8 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/25 flex items-center gap-2 transition"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CANDIDATE REQUIREMENT */}
        {activeStep === 2 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-base font-black text-slate-900">Candidate Requirement</h2>

            {/* Minimum Education */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Minimum Education</label>
              <div className="flex flex-wrap gap-2">
                {EDUCATION_REQUIREMENTS.map((edu) => {
                  const isSelected = minEducation === edu;
                  return (
                    <button
                      key={edu}
                      type="button"
                      onClick={() => setMinEducation(edu)}
                      className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition ${
                        isSelected
                          ? 'border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/25'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {edu}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Experience</label>
              <div className="flex flex-wrap gap-2">
                {EXPERIENCE_OPTIONS.map((exp) => {
                  const isSelected = experienceReq === exp;
                  return (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => setExperienceReq(exp)}
                      className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition ${
                        isSelected
                          ? 'border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/25'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {exp}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Gender */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Preferred gender</label>
              <div className="flex items-center gap-6">
                {['Male', 'Female', 'Any Gender'].map((gender) => (
                  <label key={gender} className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
                    <input
                      type="radio"
                      name="preferredGender"
                      checked={preferredGender === gender}
                      onChange={() => setPreferredGender(gender as any)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500 border-slate-300"
                    />
                    <span>{gender}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Skills Required */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Skills required</label>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SKILLS.map((skill) => {
                  const isSelected = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`px-3.5 py-2 rounded-2xl border text-xs font-bold flex items-center gap-1.5 transition ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50 text-orange-700 border-orange-300'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-orange-600" />}
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Manage candidates through */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Manage candidates through</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { label: 'Calls only', icon: Phone },
                  { label: 'Calls and Whatsapp', icon: MessageCircle },
                  { label: 'Apply only', icon: Briefcase },
                ].map((channel) => {
                  const Icon = channel.icon;
                  const isSelected = candidateContactChannel === channel.label;
                  return (
                    <button
                      key={channel.label}
                      type="button"
                      onClick={() => setCandidateContactChannel(channel.label as any)}
                      className={`py-3 px-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-emerald-600" />
                      <span>{channel.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terms and conditions */}
            <div className="pt-2">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="w-4 h-4 rounded text-orange-500 focus:ring-orange-500 border-slate-300"
                />
                <span className="text-xs text-slate-700 font-medium">
                  I agree to the DeliverHire <span className="text-orange-600 font-bold underline">terms and conditions</span>
                </span>
              </label>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 flex justify-between items-center border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className="px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition"
              >
                Back
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleSubmit}
                className="px-8 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/25 flex items-center gap-2 transition disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Publishing...</span>
                ) : (
                  <>
                    <span>Publish Job</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
