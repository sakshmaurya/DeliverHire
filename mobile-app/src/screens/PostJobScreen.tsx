import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  Linking
} from 'react-native';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  X,
  Phone,
  MessageCircle,
  Sun,
  Moon,
  Clock,
  MapPin,
  Building2,
  Home,
  Factory,
  HelpCircle,
  Plus
} from 'lucide-react';

const JOB_TITLES = [
  'Mechanical Technician',
  'Business Analyst',
  'Delivery Partner',
  'Sales Executive',
  'Telecaller / BPO',
  'Office Assistant / Peon',
  'Data Entry Operator',
  'Driver / Chauffeur',
  'Security Guard',
  'Accountant',
  'Retail Store Staff',
  'Cook / Chef',
  'IT Support / Software Engineer',
  'Digital Marketing Executive',
  'Warehouse Worker / Packer',
  'Electrician / Wireman',
  'Plumber / Pipe Fitter',
  'Nurse / Healthcare Assistant',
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
  'Good Communication',
  'Basic Computer Knowledge',
  'MS Office / Excel',
  'Hindi Speaking',
  'English Speaking',
  'Two Wheeler Driving',
  'Cold Calling / Telecalling',
  'Field Sales',
  'Customer Support',
  'Tally / Accounting',
  'Time Management',
  'Team Leadership',
];

export const PostJobScreen: React.FC = () => {
  const { setCurrentStep, postJob, locality } = useApp();

  // Active step: 1 = Job details, 2 = Candidate Requirement
  const [activeStep, setActiveStep] = useState<1 | 2>(1);

  // STEP 1 STATE
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [showDescription, setShowDescription] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [openings, setOpenings] = useState('');
  const [minSalary, setMinSalary] = useState('');
  const [maxSalary, setMaxSalary] = useState('');
  const [jobShift, setJobShift] = useState<'Day Shift' | 'Night Shift' | 'Any shift'>('Day Shift');
  const [jobType, setJobType] = useState<'Field Job' | 'Office Job' | 'Work From Home' | 'Industry Job'>('Office Job');
  const [candidateRadius, setCandidateRadius] = useState<'Same District' | 'Across State'>('Same District');
  const [chargeFee, setChargeFee] = useState<'Yes' | 'No'>('No');

  // STEP 2 STATE
  const [minEducation, setMinEducation] = useState('Graduate');
  const [experienceReq, setExperienceReq] = useState('1-3 Years');
  const [preferredGender, setPreferredGender] = useState<'Male' | 'Female' | 'Any Gender'>('Any Gender');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Good Communication']);
  const [manageThrough, setManageThrough] = useState<'Calls only' | 'Calls and Whatsapp' | 'Apply only'>('Calls and Whatsapp');
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Modals
  const [isTitleModalOpen, setIsTitleModalOpen] = useState(false);
  const [isSkillsModalOpen, setIsSkillsModalOpen] = useState(false);

  // Navigation handlers
  const handleGoToDashboard = () => {
    setCurrentStep('recruiter_dashboard');
  };

  const handleBack = () => {
    if (activeStep === 2) {
      setActiveStep(1);
    } else {
      setCurrentStep('recruiter_dashboard');
    }
  };

  const handleStep1Next = () => {
    if (!companyName.trim()) {
      alert('Please enter your Company Name');
      return;
    }
    if (!jobTitle.trim()) {
      alert('Please select a Job Title');
      return;
    }
    setActiveStep(2);
  };

  const handleStep2Submit = () => {
    if (!agreeTerms) {
      alert('Please agree to the DeliverHire terms and conditions to post this job.');
      return;
    }

    // Format salary string
    const salaryDisplay =
      minSalary && maxSalary
        ? `₹${minSalary} - ₹${maxSalary}`
        : minSalary
        ? `₹${minSalary}+`
        : '₹15,000 - ₹25,000';

    postJob({
      title: jobTitle,
      company: companyName,
      salary: salaryDisplay,
      location: locality || 'New Delhi',
      vacancies: openings ? parseInt(openings, 10) : 2,
      category: jobTitle,
      jobType: jobType,
    });

    alert('🎉 Job Posted Successfully! Your job is now live for candidates.');
    setCurrentStep('recruiter_dashboard');
  };

  const handleToggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const openWhatsAppSupport = () => {
    const waUrl = 'https://wa.me/918047360560?text=Hi%20DeliverHire%20Team%2C%20I%20need%20help%20posting%20a%20delivery%20job';
    Linking.openURL(waUrl).catch(() => window.open(waUrl, '_blank'));
  };

  return (
    <View style={styles.container}>
      {/* Top Header matching Images 7 & 8 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.headerBackBtn} activeOpacity={0.7}>
          <ArrowLeft size={22} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post a job</Text>
        <TouchableOpacity
          onPress={handleGoToDashboard}
          style={styles.dashboardBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.dashboardBtnText}>Go to dashboard</Text>
        </TouchableOpacity>
      </View>

      {/* Step Progress Indicator */}
      <View style={styles.progressRow}>
        {/* Step 1 Indicator */}
        <View style={styles.stepIndicatorItem}>
          <View
            style={[
              styles.stepBadge,
              activeStep === 1 ? styles.stepBadgeYellow : styles.stepBadgeGreen,
            ]}
          >
            {activeStep > 1 ? (
              <Check size={16} color="#FFFFFF" strokeWidth={3} />
            ) : (
              <Text style={styles.stepBadgeText}>1</Text>
            )}
          </View>
          <Text style={styles.stepLabel}>Job{'\n'}details</Text>
        </View>

        {/* Step Line */}
        <View style={styles.stepDividerLine} />

        {/* Step 2 Indicator */}
        <View style={styles.stepIndicatorItem}>
          <View
            style={[
              styles.stepBadge,
              activeStep === 2 ? styles.stepBadgeYellow : styles.stepBadgeGray,
            ]}
          >
            <Text
              style={[
                styles.stepBadgeText,
                activeStep === 2 ? styles.stepBadgeTextYellow : styles.stepBadgeTextGray,
              ]}
            >
              2
            </Text>
          </View>
          <Text style={styles.stepLabel}>Candidate{'\n'}Requirement</Text>
        </View>
      </View>

      {/* Content Form */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ============================================================== */}
        {/* STEP 1: JOB DETAILS (Matching Reference Images 7 & 8)           */}
        {/* ============================================================== */}
        {activeStep === 1 && (
          <View>
            <Text style={styles.sectionHeading}>About the Job</Text>

            {/* Company Name */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.textInput}
                value={companyName}
                onChangeText={setCompanyName}
                placeholder="Company Name"
                placeholderTextColor="#94A3B8"
              />
            </View>

            {/* Select Job Title Dropdown */}
            <View style={styles.inputGroup}>
              <TouchableOpacity
                style={styles.dropdownInput}
                onPress={() => setIsTitleModalOpen(true)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.dropdownText,
                    !jobTitle ? styles.dropdownPlaceholder : null,
                  ]}
                  numberOfLines={1}
                >
                  {jobTitle || 'Select Job title'}
                </Text>
                <ChevronDown size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            {/* + Add job description (Optional) link */}
            {!showDescription ? (
              <TouchableOpacity
                style={styles.addDescLink}
                onPress={() => setShowDescription(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.addDescText}>
                  + Add job description <Text style={styles.optionalText}>(Optional)</Text>
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.inputGroup}>
                <Text style={styles.fieldLabel}>Job description (Optional)</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  value={jobDescription}
                  onChangeText={setJobDescription}
                  placeholder="Explain roles, responsibilities, timings, and work details..."
                  placeholderTextColor="#94A3B8"
                  multiline
                  numberOfLines={4}
                />
              </View>
            )}

            {/* Number of openings */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Number of openings</Text>
              <TextInput
                style={styles.textInput}
                value={openings}
                onChangeText={setOpenings}
                placeholder="Enter number of openings"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
              />
            </View>

            {/* Monthly income */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Monthly income</Text>
              <View style={styles.salaryRow}>
                <TextInput
                  style={[styles.textInput, styles.salaryInput]}
                  value={minSalary}
                  onChangeText={setMinSalary}
                  placeholder="Enter min salary"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                />
                <Text style={styles.toText}>to</Text>
                <TextInput
                  style={[styles.textInput, styles.salaryInput]}
                  value={maxSalary}
                  onChangeText={setMaxSalary}
                  placeholder="Enter max salary"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Job shift */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Job shift</Text>
              <View style={styles.pillsRow}>
                <TouchableOpacity
                  style={[
                    styles.shiftPill,
                    jobShift === 'Day Shift' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setJobShift('Day Shift')}
                  activeOpacity={0.8}
                >
                  <Sun size={15} color={jobShift === 'Day Shift' ? '#0F172A' : '#64748B'} />
                  <Text
                    style={[
                      styles.pillText,
                      jobShift === 'Day Shift' ? styles.pillTextActive : null,
                    ]}
                  >
                    Day Shift
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.shiftPill,
                    jobShift === 'Night Shift' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setJobShift('Night Shift')}
                  activeOpacity={0.8}
                >
                  <Moon size={15} color={jobShift === 'Night Shift' ? '#0F172A' : '#64748B'} />
                  <Text
                    style={[
                      styles.pillText,
                      jobShift === 'Night Shift' ? styles.pillTextActive : null,
                    ]}
                  >
                    Night Shift
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.shiftPill,
                    jobShift === 'Any shift' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setJobShift('Any shift')}
                  activeOpacity={0.8}
                >
                  <Clock size={15} color={jobShift === 'Any shift' ? '#0F172A' : '#64748B'} />
                  <Text
                    style={[
                      styles.pillText,
                      jobShift === 'Any shift' ? styles.pillTextActive : null,
                    ]}
                  >
                    Any shift
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Job type */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Job type</Text>
              <View style={styles.typeWrap}>
                <TouchableOpacity
                  style={[
                    styles.typePill,
                    jobType === 'Field Job' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setJobType('Field Job')}
                  activeOpacity={0.8}
                >
                  <MapPin size={15} color="#0F172A" />
                  <Text
                    style={[
                      styles.pillText,
                      jobType === 'Field Job' ? styles.pillTextActive : null,
                    ]}
                  >
                    Field Job
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.typePill,
                    jobType === 'Office Job' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setJobType('Office Job')}
                  activeOpacity={0.8}
                >
                  <Building2 size={15} color="#0F172A" />
                  <Text
                    style={[
                      styles.pillText,
                      jobType === 'Office Job' ? styles.pillTextActive : null,
                    ]}
                  >
                    Office Job
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.typePill,
                    jobType === 'Work From Home' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setJobType('Work From Home')}
                  activeOpacity={0.8}
                >
                  <Home size={15} color="#0F172A" />
                  <Text
                    style={[
                      styles.pillText,
                      jobType === 'Work From Home' ? styles.pillTextActive : null,
                    ]}
                  >
                    Work From Home
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.typePill,
                    jobType === 'Industry Job' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setJobType('Industry Job')}
                  activeOpacity={0.8}
                >
                  <Factory size={15} color="#0F172A" />
                  <Text
                    style={[
                      styles.pillText,
                      jobType === 'Industry Job' ? styles.pillTextActive : null,
                    ]}
                  >
                    Industry Job
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Where do you want candidates from? */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Where do you want candidates from?</Text>
              <View style={styles.segmentedToggle}>
                <TouchableOpacity
                  style={[
                    styles.segmentBtn,
                    candidateRadius === 'Same District' ? styles.segmentBtnActive : null,
                  ]}
                  onPress={() => setCandidateRadius('Same District')}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      candidateRadius === 'Same District' ? styles.segmentTextActive : null,
                    ]}
                  >
                    Same District
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.segmentBtn,
                    candidateRadius === 'Across State' ? styles.segmentBtnActiveDark : null,
                  ]}
                  onPress={() => setCandidateRadius('Across State')}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      candidateRadius === 'Across State' ? styles.segmentTextActiveDark : null,
                    ]}
                  >
                    Across State
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* For this job, will you charge any fee from candidates */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>
                For this job, will you charge any fee from candidates
              </Text>
              <View style={styles.radioRow}>
                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => setChargeFee('Yes')}
                  activeOpacity={0.8}
                >
                  <View style={[styles.radioCircle, chargeFee === 'Yes' ? styles.radioSelected : null]}>
                    {chargeFee === 'Yes' && <View style={styles.radioDot} />}
                  </View>
                  <Text style={styles.radioLabel}>Yes</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => setChargeFee('No')}
                  activeOpacity={0.8}
                >
                  <View style={[styles.radioCircle, chargeFee === 'No' ? styles.radioSelected : null]}>
                    {chargeFee === 'No' && <View style={styles.radioDot} />}
                  </View>
                  <Text style={styles.radioLabel}>No</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* ============================================================== */}
        {/* STEP 2: CANDIDATE REQUIREMENT (Matching Reference Image 8)     */}
        {/* ============================================================== */}
        {activeStep === 2 && (
          <View>
            <Text style={styles.sectionHeading}>Candidate Requirement</Text>

            {/* Minimum Education */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Minimum Education</Text>
              <View style={styles.pillsWrap}>
                {EDUCATION_REQUIREMENTS.map((edu) => {
                  const isSelected = minEducation === edu;
                  return (
                    <TouchableOpacity
                      key={edu}
                      style={[styles.selectPill, isSelected ? styles.pillActiveYellow : null]}
                      onPress={() => setMinEducation(edu)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.pillText,
                          isSelected ? styles.pillTextActive : null,
                        ]}
                      >
                        {edu}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Experience */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Experience</Text>
              <View style={styles.pillsWrap}>
                {EXPERIENCE_OPTIONS.map((exp) => {
                  const isSelected = experienceReq === exp;
                  return (
                    <TouchableOpacity
                      key={exp}
                      style={[styles.selectPill, isSelected ? styles.pillActiveYellow : null]}
                      onPress={() => setExperienceReq(exp)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.pillText,
                          isSelected ? styles.pillTextActive : null,
                        ]}
                      >
                        {exp}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Preferred gender */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Preferred gender</Text>
              <View style={styles.radioRow}>
                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => setPreferredGender('Male')}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.radioCircle,
                      preferredGender === 'Male' ? styles.radioSelected : null,
                    ]}
                  >
                    {preferredGender === 'Male' && <View style={styles.radioDot} />}
                  </View>
                  <Text style={styles.radioLabel}>Male</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => setPreferredGender('Female')}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.radioCircle,
                      preferredGender === 'Female' ? styles.radioSelected : null,
                    ]}
                  >
                    {preferredGender === 'Female' && <View style={styles.radioDot} />}
                  </View>
                  <Text style={styles.radioLabel}>Female</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => setPreferredGender('Any Gender')}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.radioCircle,
                      preferredGender === 'Any Gender' ? styles.radioSelected : null,
                    ]}
                  >
                    {preferredGender === 'Any Gender' && <View style={styles.radioDot} />}
                  </View>
                  <Text style={styles.radioLabel}>Any Gender</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Skills required */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Skills required</Text>
              <TouchableOpacity
                style={styles.dropdownInput}
                onPress={() => setIsSkillsModalOpen(true)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.dropdownText,
                    selectedSkills.length === 0 ? styles.dropdownPlaceholder : null,
                  ]}
                  numberOfLines={1}
                >
                  {selectedSkills.length > 0
                    ? selectedSkills.join(', ')
                    : 'Skills required'}
                </Text>
                <ChevronDown size={20} color="#64748B" />
              </TouchableOpacity>

              {/* Selected skills chips */}
              {selectedSkills.length > 0 && (
                <View style={styles.chipWrap}>
                  {selectedSkills.map((sk) => (
                    <View key={sk} style={styles.skillChip}>
                      <Text style={styles.skillChipText}>{sk}</Text>
                      <TouchableOpacity
                        onPress={() => handleToggleSkill(sk)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <X size={14} color="#64748B" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>

            {/* Manage candidates through */}
            <View style={styles.inputGroup}>
              <Text style={styles.fieldLabel}>Manage candidates through</Text>
              <View style={styles.pillsWrap}>
                <TouchableOpacity
                  style={[
                    styles.managePill,
                    manageThrough === 'Calls only' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setManageThrough('Calls only')}
                  activeOpacity={0.8}
                >
                  <Phone size={15} color="#0F172A" />
                  <Text
                    style={[
                      styles.pillText,
                      manageThrough === 'Calls only' ? styles.pillTextActive : null,
                    ]}
                  >
                    Calls only
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.managePill,
                    manageThrough === 'Calls and Whatsapp' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setManageThrough('Calls and Whatsapp')}
                  activeOpacity={0.8}
                >
                  <MessageCircle size={15} color="#16A34A" />
                  <Text
                    style={[
                      styles.pillText,
                      manageThrough === 'Calls and Whatsapp' ? styles.pillTextActive : null,
                    ]}
                  >
                    Calls and Whatsapp
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.managePill,
                    manageThrough === 'Apply only' ? styles.pillActiveYellow : null,
                  ]}
                  onPress={() => setManageThrough('Apply only')}
                  activeOpacity={0.8}
                >
                  <Text style={{ fontSize: 13 }}>🎯</Text>
                  <Text
                    style={[
                      styles.pillText,
                      manageThrough === 'Apply only' ? styles.pillTextActive : null,
                    ]}
                  >
                    Apply only
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Terms and conditions agreement checkbox */}
            <TouchableOpacity
              style={styles.termsRow}
              onPress={() => setAgreeTerms(!agreeTerms)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, agreeTerms ? styles.checkboxChecked : null]}>
                {agreeTerms && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
              </View>
              <Text style={styles.termsText}>
                I agree to DeliverHire's <Text style={styles.termsHighlight}>terms and conditions</Text>
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Floating Help and Support Pill matching screenshots */}
      <TouchableOpacity
        style={styles.floatingHelp}
        onPress={openWhatsAppSupport}
        activeOpacity={0.9}
      >
        <View style={styles.avatarCircle}>
          <Text style={{ fontSize: 18 }}>👩‍💼</Text>
        </View>
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={{ fontSize: 13 }}>🎧</Text>
            <Text style={styles.helpTitle}>Help and Support</Text>
          </View>
          <Text style={styles.helpSubtitle}>How can we help?</Text>
        </View>
      </TouchableOpacity>

      {/* Bottom Sticky Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={handleBack}
          activeOpacity={0.8}
        >
          <Text style={styles.backBtnText}>Back</Text>
        </TouchableOpacity>

        {activeStep === 1 ? (
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={handleStep1Next}
            activeOpacity={0.85}
          >
            <Text style={styles.nextBtnText}>Next →</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={handleStep2Submit}
            activeOpacity={0.85}
          >
            <Text style={styles.nextBtnText}>Post Job →</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Job Title Picker Modal */}
      <Modal visible={isTitleModalOpen} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalHeaderTitle}>Select Job Title</Text>
              <TouchableOpacity onPress={() => setIsTitleModalOpen(false)}>
                <X size={22} color="#0F172A" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 380 }} showsVerticalScrollIndicator={false}>
              {JOB_TITLES.map((title) => (
                <TouchableOpacity
                  key={title}
                  style={[
                    styles.modalItemRow,
                    jobTitle === title ? styles.modalItemActive : null,
                  ]}
                  onPress={() => {
                    setJobTitle(title);
                    setIsTitleModalOpen(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.modalItemText,
                      jobTitle === title ? styles.modalItemTextActive : null,
                    ]}
                  >
                    {title}
                  </Text>
                  {jobTitle === title && <Check size={18} color="#F97316" strokeWidth={2.5} />}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Skills Picker Modal */}
      <Modal visible={isSkillsModalOpen} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalHeaderTitle}>Select Skills Required</Text>
              <TouchableOpacity onPress={() => setIsSkillsModalOpen(false)}>
                <X size={22} color="#0F172A" />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 380 }} showsVerticalScrollIndicator={false}>
              {POPULAR_SKILLS.map((sk) => {
                const isSelected = selectedSkills.includes(sk);
                return (
                  <TouchableOpacity
                    key={sk}
                    style={[styles.modalItemRow, isSelected ? styles.modalItemActive : null]}
                    onPress={() => handleToggleSkill(sk)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.modalItemText,
                        isSelected ? styles.modalItemTextActive : null,
                      ]}
                    >
                      {sk}
                    </Text>
                    <View
                      style={[
                        styles.checkbox,
                        isSelected ? styles.checkboxCheckedYellow : null,
                      ]}
                    >
                      {isSelected && <Check size={14} color="#0F172A" strokeWidth={3} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            <TouchableOpacity
              style={[styles.nextBtn, { marginTop: 14 }]}
              onPress={() => setIsSkillsModalOpen(false)}
            >
              <Text style={styles.nextBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerBackBtn: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  dashboardBtn: {
    borderWidth: 1.2,
    borderColor: '#0F172A',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  dashboardBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },

  // Progress Bar
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
    gap: 8,
  },
  stepIndicatorItem: {
    alignItems: 'center',
    flex: 1,
    maxWidth: 110,
  },
  stepBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  stepBadgeYellow: {
    borderWidth: 2,
    borderColor: '#F97316',
    backgroundColor: '#FEF08A',
  },
  stepBadgeGreen: {
    backgroundColor: '#16A34A',
  },
  stepBadgeGray: {
    backgroundColor: '#E2E8F0',
  },
  stepBadgeText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  stepBadgeTextYellow: {
    color: '#0F172A',
  },
  stepBadgeTextGray: {
    color: '#64748B',
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
    textAlign: 'center',
    lineHeight: 14,
  },
  stepDividerLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E2E8F0',
    marginBottom: 20,
    maxWidth: 80,
  },

  // Scroll Content
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 110,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },
  dropdownInput: {
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  dropdownText: {
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
    flex: 1,
  },
  dropdownPlaceholder: {
    color: '#94A3B8',
  },
  addDescLink: {
    marginBottom: 16,
    marginTop: -4,
  },
  addDescText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
  },
  optionalText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '400',
  },

  // Salary Row
  salaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  salaryInput: {
    flex: 1,
  },
  toText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },

  // Pills Row
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  shiftPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
  },
  typeWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  typePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
  },
  selectPill: {
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
  },
  managePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
  },
  pillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  pillActiveYellow: {
    borderColor: '#F97316',
    backgroundColor: '#FEF9C3',
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  pillTextActive: {
    color: '#0F172A',
    fontWeight: '700',
  },

  // Segmented toggle
  segmentedToggle: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 24,
    padding: 3,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentBtnActiveDark: {
    backgroundColor: '#334155',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  segmentTextActive: {
    color: '#0F172A',
  },
  segmentTextActiveDark: {
    color: '#FFFFFF',
  },

  // Radio
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#64748B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#0F172A',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0F172A',
  },
  radioLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },

  // Skills Chips
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  skillChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },

  // Terms and conditions
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#64748B',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  checkboxCheckedYellow: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },
  termsText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
    flex: 1,
  },
  termsHighlight: {
    color: '#F97316',
    fontWeight: '700',
  },

  // Floating Help
  floatingHelp: {
    position: 'absolute',
    bottom: 84,
    right: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEF08A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  helpSubtitle: {
    fontSize: 10,
    color: '#64748B',
  },

  // Bottom Sticky Bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  backBtn: {
    flex: 1,
    borderWidth: 1.4,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  nextBtn: {
    flex: 1.5,
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // Modals
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '100%',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    width: '100%',
    maxWidth: 440,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalHeaderTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  modalItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  modalItemActive: {
    backgroundColor: '#FEF9C3',
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  modalItemText: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
  },
  modalItemTextActive: {
    color: '#0F172A',
    fontWeight: '800',
  },
});

