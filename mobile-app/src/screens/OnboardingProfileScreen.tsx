import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal
} from 'react-native';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  Check,
  Search,
  ChevronDown,
  Info,
  X,
  Target,
  Upload,
  FileText
} from 'lucide-react';

const EDUCATION_OPTIONS = [
  'Below 10th',
  '10th',
  '12th',
  'Diploma/ITI',
  'Graduate',
  'Post Graduate',
];

const COURSE_OPTIONS = [
  'B Tech / BE in Computer Science',
  'B Tech / BE (Mechanical / Civil / Electrical)',
  'B.Com (Commerce / Accounts)',
  'B.A. (Arts / Humanities)',
  'B.Sc. (Science / Math)',
  'BBA / BMS (Management)',
  'BCA / MCA (Computer Applications)',
  'Diploma in Engineering',
  'ITI Electrician / Fitter / Mechanic',
  '12th Pass (Science / Commerce / Arts)',
  'Other Degree / Course',
];

const YEAR_OPTIONS = [
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
  '2019',
  'Before 2019',
];

const CITY_OPTIONS = [
  'New Delhi',
  'Noida',
  'Gurugram',
  'Faridabad',
  'Ghaziabad',
  'Gautam Buddha Nagar',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Pune',
];

const LOCALITY_OPTIONS: Record<string, string[]> = {
  'New Delhi': [
    'A-Block Ashok Nagar',
    'Connaught Place',
    'Laxmi Nagar',
    'Karol Bagh',
    'Pusa Institute',
    'Janakpuri',
    'Rohini',
    'Saket',
  ],
  'Noida': ['Sector 62', 'Sector 18', 'Sector 15', 'Sector 137'],
  'Gurugram': ['Cyber City', 'Sector 29', 'Sohna Road', 'Udyog Vihar'],
  'Faridabad': ['Sector 15', 'NIT Faridabad', 'Badarpur Border'],
  'Ghaziabad': ['Indirapuram', 'Vaishali', 'Raj Nagar'],
  'Gautam Buddha Nagar': ['Greater Noida West', 'Pari Chowk'],
};

const EXPERIENCE_DURATIONS = [
  'Less than 1 year',
  '1 - 2 years',
  '2 - 3 years',
  '3 - 5 years',
  '5+ years',
];

const SALARY_SLABS = [
  'upto ₹10,000',
  '₹10,000 - ₹20,000',
  '₹20,000 - ₹30,000',
  '₹30,000 - ₹50,000',
  '₹50,000+',
];

// Categorized roles from screenshots
const CATEGORIZED_ROLES: { category: string; roles: string[] }[] = [
  {
    category: 'Accounting & Finance',
    roles: [
      'Accounts',
      'Accounts Receivable',
      'Accounts Support',
      'Audit',
      'Banking & Finance',
      'Finance',
      'Sales',
    ],
  },
  {
    category: 'Admin & Back Office',
    roles: [
      'Admin',
      'Business Development',
      'Coordination',
      'Data Entry',
      'Office Support',
    ],
  },
  {
    category: 'Agriculture & Farming',
    roles: ['Agri Sales', 'Farming', 'Horticulture', 'Labour'],
  },
  {
    category: 'Beauty & Wellness',
    roles: ['Fitness', 'Makeup', 'Nail Care', 'Salon'],
  },
  {
    category: 'Construction & Engineering',
    roles: ['Civil Engineer', 'Construction Labour', 'Drafting'],
  },
  {
    category: 'Creative & Media',
    roles: [
      'artist',
      'Content Creation',
      'Graphic Design',
      'Photographer',
      'Social Media',
      'Video Production',
    ],
  },
  {
    category: 'Customer Support & BPO',
    roles: ['Back Office', 'Customer Support', 'Domain Process Support'],
  },
  {
    category: 'IT & Software',
    roles: [
      'IT Support',
      'Mobile Development',
      'Web Development',
      'QA & Testing',
      'Computer Operator',
    ],
  },
  {
    category: 'Delivery & Logistics',
    roles: [
      'Delivery Partner / Rider',
      'Driver (2-Wheeler / 4-Wheeler)',
      'Warehouse Executive',
    ],
  },
];

// Categorized skills for Step 3
const CATEGORIZED_SKILLS: { category: string; skills: string[] }[] = [
  {
    category: 'Computer & Office Skills',
    skills: [
      'Basic Computer Knowledge',
      'MS Excel',
      'MS Word',
      'Data Entry',
      'Fast Typing',
      'Tally ERP',
      'PowerPoint',
      'Internet Browsing & Email',
    ],
  },
  {
    category: 'Communication & Soft Skills',
    skills: [
      'Hindi Speaking',
      'English Speaking',
      'Good Communication',
      'Customer Handling',
      'Cold Calling',
      'Telecalling',
      'Team Player',
    ],
  },
  {
    category: 'Sales & Marketing',
    skills: [
      'Field Sales',
      'Client Meeting',
      'Payment Collection',
      'B2B Sales',
      'Lead Generation',
      'Retail Billing',
    ],
  },
  {
    category: 'Technical & Trade',
    skills: [
      'Machine Operating',
      'Maintenance & Repair',
      'Electrical Basics',
      'Vehicle Driving',
      'Troubleshooting',
    ],
  },
];

export const OnboardingProfileScreen: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    setLocality,
    selectedState,
    setSelectedState,
    setCurrentStep,
    setCurrentTab,
  } = useApp();

  // Step state: 1 = Basic details, 2 = Roles, 3 = Skills
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);

  // STEP 1 Form State - ZERO PRE-FILLED DATA!
  const [name, setName] = useState(userProfile.name || '');
  const [age, setAge] = useState(userProfile.age ? String(userProfile.age) : '');
  const [gender, setGender] = useState(userProfile.gender || '');
  const [education, setEducation] = useState(userProfile.education || '');
  const [courseName, setCourseName] = useState(userProfile.course || '');
  const [courseCompletedYear, setCourseCompletedYear] = useState(
    userProfile.courseCompletedYear || ''
  );
  const [instituteName, setInstituteName] = useState(
    userProfile.instituteName || ''
  );
  const [isFresher, setIsFresher] = useState(
    userProfile.isFresher !== undefined ? userProfile.isFresher : true
  );
  const [experienceDuration, setExperienceDuration] = useState(
    userProfile.experience && userProfile.experience !== 'Fresher'
      ? userProfile.experience
      : ''
  );
  const [currentRole, setCurrentRole] = useState(userProfile.currentRole || '');
  const [previousCompany, setPreviousCompany] = useState('');
  const [lastSalary, setLastSalary] = useState('');
  const [city, setCity] = useState(userProfile.state || selectedState || '');
  const [localArea, setLocalArea] = useState(userProfile.locality || '');

  // STEP 2 Roles State - ZERO PRE-FILLED DATA!
  const [selectedRoles, setSelectedRoles] = useState<string[]>(
    userProfile.jobRoles && userProfile.jobRoles.length > 0 ? userProfile.jobRoles : []
  );
  const [roleSearch, setRoleSearch] = useState('');

  // STEP 3 Skills State - ZERO PRE-FILLED DATA!
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    userProfile.skills && userProfile.skills.length > 0 ? userProfile.skills : []
  );
  const [skillSearch, setSkillSearch] = useState('');

  // Resume State - uploaded right in skills step!
  const [resumeName, setResumeName] = useState(userProfile.resumeName || '');

  // Dropdown modals state
  const [activeDropdown, setActiveDropdown] = useState<
    'course' | 'year' | 'city' | 'locality' | null
  >(null);

  // Step 1: Use Current Location
  const handleUseCurrentLocation = () => {
    setCity('New Delhi');
    setLocalArea('A-Block Ashok Nagar');
  };

  // Step 1: Next button handler
  const handleStep1Next = () => {
    if (!name.trim()) {
      alert('Please enter your Name');
      return;
    }
    setActiveStep(2);
  };

  // Step 2: Toggle Role
  const handleToggleRole = (role: string) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter((r) => r !== role));
    } else {
      if (selectedRoles.length >= 4) {
        alert('You can select a maximum of 4 roles');
        return;
      }
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  // Step 2: Next button handler
  const handleStep2Next = () => {
    if (selectedRoles.length === 0) {
      alert('Please select at least 1 preferred role');
      return;
    }
    setActiveStep(3);
  };

  // Step 3: Toggle Skill
  const handleToggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  // Resume Upload Handler (native web file picker)
  const handleUploadResume = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx';
    input.onchange = (e: any) => {
      const file = e.target?.files?.[0];
      if (file) {
        setResumeName(file.name);
      }
    };
    input.click();
  };

  // Step 3: Final Submit handler (Save & Find Jobs)
  const handleFinalSave = () => {
    const fullLocality = localArea ? (city ? `${localArea}, ${city}` : localArea) : city;

    updateUserProfile({
      name: name.trim(),
      age: age ? parseInt(age, 10) : 0,
      gender,
      education,
      course: courseName,
      courseCompletedYear,
      instituteName,
      isFresher,
      experience: isFresher ? 'Fresher' : (experienceDuration || 'Experienced'),
      currentRole: isFresher ? '' : currentRole.trim(),
      locality: fullLocality,
      state: city,
      jobRoles: selectedRoles,
      skills: selectedSkills,
      resumeName,
      isRegistered: true,
    });

    if (fullLocality) setLocality(fullLocality);
    if (city) setSelectedState(city);

    // Navigate to Jobs Feed or return to Profile if editing!
    if (userProfile.isRegistered) {
      setCurrentTab('profile');
    } else {
      setCurrentTab('jobs');
    }
    setCurrentStep('main');
  };

  const handleBack = () => {
    if (activeStep === 3) {
      setActiveStep(2);
    } else if (activeStep === 2) {
      setActiveStep(1);
    } else {
      if (userProfile.isRegistered && userProfile.name) {
        setCurrentTab('profile');
        setCurrentStep('main');
      } else {
        setCurrentStep('role_select');
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Bar matching Screenshots */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={handleBack} style={styles.backBtn} activeOpacity={0.7}>
          <ArrowLeft size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {activeStep === 1 && 'Enter basic details'}
          {activeStep === 2 && 'Select preferred roles'}
          {activeStep === 3 && 'Select skills'}
        </Text>
        <View style={{ width: 28 }} />
      </View>

      {/* 3-Step Wizard Progress Bar (Matching Screenshots 1 & 3) */}
      <View style={styles.stepProgressContainer}>
        {/* Step 1 Circle & Label */}
        <View style={styles.stepItem}>
          <View
            style={[
              styles.stepCircle,
              activeStep >= 1 ? styles.stepCircleActive : styles.stepCircleInactive,
            ]}
          >
            {activeStep > 1 ? (
              <Check size={14} color="#FFFFFF" strokeWidth={3} />
            ) : (
              <Text style={styles.stepNumberActive}>1</Text>
            )}
          </View>
          <Text style={[styles.stepLabel, activeStep === 1 ? styles.stepLabelActive : null]}>
            Basic details
          </Text>
        </View>

        {/* Line 1 -> 2 */}
        <View
          style={[styles.stepLine, activeStep >= 2 ? styles.stepLineActive : null]}
        />

        {/* Step 2 Circle & Label */}
        <View style={styles.stepItem}>
          <View
            style={[
              styles.stepCircle,
              activeStep >= 2 ? styles.stepCircleActive : styles.stepCircleInactive,
            ]}
          >
            {activeStep > 2 ? (
              <Check size={14} color="#FFFFFF" strokeWidth={3} />
            ) : (
              <Text style={activeStep >= 2 ? styles.stepNumberActive : styles.stepNumberInactive}>
                2
              </Text>
            )}
          </View>
          <Text style={[styles.stepLabel, activeStep === 2 ? styles.stepLabelActive : null]}>
            Roles
          </Text>
        </View>

        {/* Line 2 -> 3 */}
        <View
          style={[styles.stepLine, activeStep >= 3 ? styles.stepLineActive : null]}
        />

        {/* Step 3 Circle & Label */}
        <View style={styles.stepItem}>
          <View
            style={[
              styles.stepCircle,
              activeStep === 3 ? styles.stepCircleActive : styles.stepCircleInactive,
            ]}
          >
            <Text style={activeStep === 3 ? styles.stepNumberActive : styles.stepNumberInactive}>
              3
            </Text>
          </View>
          <Text style={[styles.stepLabel, activeStep === 3 ? styles.stepLabelActive : null]}>
            Skills
          </Text>
        </View>
      </View>

      {/* ============================================================== */}
      {/* STEP 1: BASIC DETAILS (Matching Screenshots 1 & 2)             */}
      {/* ============================================================== */}
      {activeStep === 1 && (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionHeader}>About you</Text>

          {/* Name */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput
              style={styles.textInput}
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* Age */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Age</Text>
            <TextInput
              style={styles.textInput}
              value={age}
              onChangeText={setAge}
              placeholder="Enter your age"
              keyboardType="number-pad"
              maxLength={2}
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* Gender */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Gender</Text>
            <View style={styles.genderRow}>
              <TouchableOpacity
                style={[styles.genderPill, gender === 'Male' ? styles.pillSelected : null]}
                onPress={() => setGender('Male')}
                activeOpacity={0.8}
              >
                <Text style={styles.genderEmoji}>👨</Text>
                <Text style={[styles.pillText, gender === 'Male' ? styles.pillTextSelected : null]}>
                  Male
                </Text>
                {gender === 'Male' && <Check size={14} color="#F97316" strokeWidth={2.5} />}
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.genderPill, gender === 'Female' ? styles.pillSelected : null]}
                onPress={() => setGender('Female')}
                activeOpacity={0.8}
              >
                <Text style={styles.genderEmoji}>👩</Text>
                <Text style={[styles.pillText, gender === 'Female' ? styles.pillTextSelected : null]}>
                  Female
                </Text>
                {gender === 'Female' && <Check size={14} color="#F97316" strokeWidth={2.5} />}
              </TouchableOpacity>
            </View>
          </View>

          {/* Educational qualification */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Educational qualification</Text>
            <View style={styles.pillsWrap}>
              {EDUCATION_OPTIONS.map((edu) => {
                const isSelected = education === edu;
                return (
                  <TouchableOpacity
                    key={edu}
                    style={[styles.eduPill, isSelected ? styles.pillSelected : null]}
                    onPress={() => setEducation(edu)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.pillText,
                        isSelected ? styles.pillTextSelected : null,
                      ]}
                    >
                      {edu}
                    </Text>
                    {isSelected && <Check size={14} color="#F97316" strokeWidth={2.5} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Course Name */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Course Name</Text>
            <TouchableOpacity
              style={styles.dropdownBox}
              onPress={() => setActiveDropdown('course')}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.dropdownValue, !courseName ? styles.placeholderText : null]}
                numberOfLines={1}
              >
                {courseName || 'Select course'}
              </Text>
              <ChevronDown size={20} color="#64748B" />
            </TouchableOpacity>
          </View>

          {/* Course completed on */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Course completed on</Text>
            <TouchableOpacity
              style={styles.dropdownBox}
              onPress={() => setActiveDropdown('year')}
              activeOpacity={0.8}
            >
              <Text style={[styles.dropdownValue, !courseCompletedYear ? styles.placeholderText : null]}>
                {courseCompletedYear || 'Select year'}
              </Text>
              <ChevronDown size={20} color="#64748B" />
            </TouchableOpacity>
          </View>

          {/* Institute name (Optional) */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Institute name (Optional)</Text>
            <TextInput
              style={styles.textInput}
              value={instituteName}
              onChangeText={setInstituteName}
              placeholder="Enter institute name (Optional)"
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* Total work experience */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Total work experience</Text>
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setIsFresher(!isFresher)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, isFresher ? styles.checkboxChecked : null]}>
                {isFresher && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
              </View>
              <Text style={styles.checkboxLabel}>I'm a fresher (no experience)</Text>
            </TouchableOpacity>

            {/* Experience Details - Hidden when isFresher is TRUE, Shown otherwise */}
            {!isFresher && (
              <View style={styles.experienceDetailsContainer}>
                {/* 1. Experience Duration */}
                <Text style={styles.subFieldLabel}>Years of Experience</Text>
                <View style={styles.pillsWrap}>
                  {EXPERIENCE_DURATIONS.map((dur) => {
                    const isSelected = experienceDuration === dur;
                    return (
                      <TouchableOpacity
                        key={dur}
                        style={[styles.eduPill, isSelected ? styles.pillSelected : null]}
                        onPress={() => setExperienceDuration(dur)}
                        activeOpacity={0.8}
                      >
                        <Text style={[styles.pillText, isSelected ? styles.pillTextSelected : null]}>
                          {dur}
                        </Text>
                        {isSelected && <Check size={14} color="#F97316" strokeWidth={2.5} />}
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* 2. Current / Last Job Role */}
                <Text style={[styles.subFieldLabel, { marginTop: 12 }]}>Current / Last Job Role</Text>
                <TextInput
                  style={styles.textInput}
                  value={currentRole}
                  onChangeText={setCurrentRole}
                  placeholder="e.g. Technician, Sales, Office Assistant"
                  placeholderTextColor="#94A3B8"
                />

                {/* 3. Previous / Current Company (Optional) */}
                <Text style={[styles.subFieldLabel, { marginTop: 12 }]}>Company Name (Optional)</Text>
                <TextInput
                  style={styles.textInput}
                  value={previousCompany}
                  onChangeText={setPreviousCompany}
                  placeholder="e.g. ABC Pvt Ltd"
                  placeholderTextColor="#94A3B8"
                />

                {/* 4. Current / Last Monthly Salary */}
                <Text style={[styles.subFieldLabel, { marginTop: 12 }]}>Last Drawn Monthly Salary</Text>
                <View style={styles.pillsWrap}>
                  {SALARY_SLABS.map((sal) => {
                    const isSelected = lastSalary === sal;
                    return (
                      <TouchableOpacity
                        key={sal}
                        style={[styles.eduPill, isSelected ? styles.pillSelected : null]}
                        onPress={() => setLastSalary(sal)}
                        activeOpacity={0.8}
                      >
                        <Text style={[styles.pillText, isSelected ? styles.pillTextSelected : null]}>
                          {sal}
                        </Text>
                        {isSelected && <Check size={14} color="#F97316" strokeWidth={2.5} />}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>

          {/* Location */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>Location</Text>

            <Text style={styles.subFieldLabel}>City</Text>
            <TouchableOpacity
              style={[styles.dropdownBox, { marginBottom: 12 }]}
              onPress={() => setActiveDropdown('city')}
              activeOpacity={0.8}
            >
              <Text style={[styles.dropdownValue, !city ? styles.placeholderText : null]}>
                {city || 'Select city'}
              </Text>
              <ChevronDown size={20} color="#64748B" />
            </TouchableOpacity>

            <Text style={styles.subFieldLabel}>Locality</Text>
            <TouchableOpacity
              style={styles.dropdownBox}
              onPress={() => setActiveDropdown('locality')}
              activeOpacity={0.8}
            >
              <Text style={[styles.dropdownValue, !localArea ? styles.placeholderText : null]}>
                {localArea || 'Select locality'}
              </Text>
              <ChevronDown size={20} color="#64748B" />
            </TouchableOpacity>

            {/* Use current location link */}
            <TouchableOpacity
              style={styles.useLocRow}
              onPress={handleUseCurrentLocation}
              activeOpacity={0.7}
            >
              <Target size={15} color="#F97316" strokeWidth={2.5} />
              <Text style={styles.useLocText}>Use current location</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {/* ============================================================== */}
      {/* STEP 2: SELECT PREFERRED ROLES (Matching Screenshots 3-7)      */}
      {/* ============================================================== */}
      {activeStep === 2 && (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Search box */}
          <View style={styles.searchBar}>
            <Search size={18} color="#64748B" />
            <TextInput
              style={styles.searchInput}
              value={roleSearch}
              onChangeText={setRoleSearch}
              placeholder="Search category/roles"
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* Selected Roles Chips Row */}
          {selectedRoles.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.chipsScroll}
            >
              {selectedRoles.map((role) => (
                <View key={role} style={styles.selectedRoleChip}>
                  <Text style={styles.selectedRoleText}>{role}</Text>
                  <TouchableOpacity onPress={() => handleToggleRole(role)} style={{ padding: 2 }}>
                    <X size={14} color="#64748B" />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          )}

          {/* Info pill: X / 4 roles selected */}
          <View style={styles.infoRow}>
            <Info size={15} color="#F97316" />
            <Text style={styles.infoText}>{selectedRoles.length} / 4 roles selected</Text>
          </View>

          {/* Categorized Roles List */}
          {CATEGORIZED_ROLES.map((group) => {
            const filteredRoles = group.roles.filter((r) =>
              r.toLowerCase().includes(roleSearch.toLowerCase())
            );
            if (filteredRoles.length === 0) return null;

            return (
              <View key={group.category} style={styles.groupContainer}>
                <View style={styles.groupHeader}>
                  <Text style={styles.groupTitle}>{group.category}</Text>
                </View>

                {filteredRoles.map((role) => {
                  const isChecked = selectedRoles.includes(role);
                  return (
                    <TouchableOpacity
                      key={role}
                      style={styles.roleItemRow}
                      onPress={() => handleToggleRole(role)}
                      activeOpacity={0.7}
                    >
                      <View style={[styles.roleCheckbox, isChecked ? styles.roleCheckboxChecked : null]}>
                        {isChecked && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
                      </View>
                      <Text style={styles.roleItemTitle}>{role}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            );
          })}
        </ScrollView>
      )}

      {/* ============================================================== */}
      {/* STEP 3: SELECT SKILLS & UPLOAD RESUME (User Request)           */}
      {/* ============================================================== */}
      {activeStep === 3 && (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. UPLOAD RESUME SECTION (Top of Skills Step) */}
          <View style={styles.resumeCard}>
            <View style={styles.resumeCardHeader}>
              <Text style={styles.resumeTitle}>Upload Resume</Text>
              <Text style={styles.resumeSub}>
                Candidates with a resume get direct calls faster from recruiters
              </Text>
            </View>

            <TouchableOpacity
              style={styles.dashedResumeBox}
              onPress={handleUploadResume}
              activeOpacity={0.8}
            >
              {resumeName ? (
                <View style={styles.uploadedFileRow}>
                  <FileText size={26} color="#F97316" />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.uploadedFileName} numberOfLines={1}>
                      {resumeName}
                    </Text>
                    <Text style={styles.uploadedSuccessText}>✔ Resume attached successfully</Text>
                  </View>
                  <TouchableOpacity
                    onPress={(e) => {
                      e.stopPropagation();
                      setResumeName('');
                    }}
                    style={styles.removeFileBtn}
                  >
                    <X size={18} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.uploadPlaceholder}>
                  <Upload size={24} color="#F97316" />
                  <Text style={styles.uploadMainText}>Upload Resume</Text>
                  <Text style={styles.uploadFormatSub}>
                    Format: pdf, doc, docx | Max file size: 5 MB
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* 2. SKILLS SELECTION */}
          <Text style={[styles.sectionHeader, { marginTop: 18, marginBottom: 10 }]}>
            Select your skills
          </Text>

          {/* Search box */}
          <View style={styles.searchBar}>
            <Search size={18} color="#64748B" />
            <TextInput
              style={styles.searchInput}
              value={skillSearch}
              onChangeText={setSkillSearch}
              placeholder="Search skills (e.g. Computer, Hindi, Tally)"
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* Selected Skills Chips Row */}
          {selectedSkills.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.chipsScroll}
            >
              {selectedSkills.map((skill) => (
                <View key={skill} style={styles.selectedRoleChip}>
                  <Text style={styles.selectedRoleText}>{skill}</Text>
                  <TouchableOpacity onPress={() => handleToggleSkill(skill)} style={{ padding: 2 }}>
                    <X size={14} color="#64748B" />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          )}

          {/* Info pill */}
          <View style={styles.infoRow}>
            <Info size={15} color="#F97316" />
            <Text style={styles.infoText}>
              {selectedSkills.length} skills selected
            </Text>
          </View>

          {/* Categorized Skills */}
          {CATEGORIZED_SKILLS.map((group) => {
            const filteredSkills = group.skills.filter((s) =>
              s.toLowerCase().includes(skillSearch.toLowerCase())
            );
            if (filteredSkills.length === 0) return null;

            return (
              <View key={group.category} style={styles.groupContainer}>
                <View style={styles.groupHeader}>
                  <Text style={styles.groupTitle}>{group.category}</Text>
                </View>

                {filteredSkills.map((skill) => {
                  const isChecked = selectedSkills.includes(skill);
                  return (
                    <TouchableOpacity
                      key={skill}
                      style={styles.roleItemRow}
                      onPress={() => handleToggleSkill(skill)}
                      activeOpacity={0.7}
                    >
                      <View style={[styles.roleCheckbox, isChecked ? styles.roleCheckboxChecked : null]}>
                        {isChecked && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
                      </View>
                      <Text style={styles.roleItemTitle}>{skill}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            );
          })}
        </ScrollView>
      )}

      {/* ============================================================== */}
      {/* BOTTOM ACTION BUTTON (Next / Save)                             */}
      {/* ============================================================== */}
      <View style={styles.bottomFixedBar}>
        {activeStep === 1 && (
          <TouchableOpacity style={styles.actionBtn} onPress={handleStep1Next} activeOpacity={0.85}>
            <Text style={styles.actionBtnText}>Next</Text>
          </TouchableOpacity>
        )}

        {activeStep === 2 && (
          <TouchableOpacity style={styles.actionBtn} onPress={handleStep2Next} activeOpacity={0.85}>
            <Text style={styles.actionBtnText}>Next</Text>
          </TouchableOpacity>
        )}

        {activeStep === 3 && (
          <TouchableOpacity style={styles.actionBtn} onPress={handleFinalSave} activeOpacity={0.85}>
            <Text style={styles.actionBtnText}>
              {userProfile.isRegistered ? 'Save Profile' : 'Save & Find Jobs'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ============================================================== */}
      {/* DROPDOWN SELECTION MODAL                                       */}
      {/* ============================================================== */}
      <Modal visible={Boolean(activeDropdown)} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {activeDropdown === 'course' && 'Select Course'}
                {activeDropdown === 'year' && 'Course Completed Year'}
                {activeDropdown === 'city' && 'Select City'}
                {activeDropdown === 'locality' && `Select Locality in ${city || 'City'}`}
              </Text>
              <TouchableOpacity onPress={() => setActiveDropdown(null)}>
                <X size={22} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 380 }}>
              {activeDropdown === 'course' &&
                COURSE_OPTIONS.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.dropdownRow}
                    onPress={() => {
                      setCourseName(item);
                      setActiveDropdown(null);
                    }}
                  >
                    <Text style={styles.dropdownRowText}>{item}</Text>
                    {courseName === item && <Check size={18} color="#F97316" strokeWidth={2.5} />}
                  </TouchableOpacity>
                ))}

              {activeDropdown === 'year' &&
                YEAR_OPTIONS.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.dropdownRow}
                    onPress={() => {
                      setCourseCompletedYear(item);
                      setActiveDropdown(null);
                    }}
                  >
                    <Text style={styles.dropdownRowText}>{item}</Text>
                    {courseCompletedYear === item && (
                      <Check size={18} color="#F97316" strokeWidth={2.5} />
                    )}
                  </TouchableOpacity>
                ))}

              {activeDropdown === 'city' &&
                CITY_OPTIONS.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.dropdownRow}
                    onPress={() => {
                      setCity(item);
                      setLocalArea(LOCALITY_OPTIONS[item]?.[0] || `${item} Central`);
                      setActiveDropdown(null);
                    }}
                  >
                    <Text style={styles.dropdownRowText}>{item}</Text>
                    {city === item && <Check size={18} color="#F97316" strokeWidth={2.5} />}
                  </TouchableOpacity>
                ))}

              {activeDropdown === 'locality' &&
                (LOCALITY_OPTIONS[city] || [
                  `${city} Central`,
                  `${city} Sector 1`,
                  `${city} Main Area`,
                ]).map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.dropdownRow}
                    onPress={() => {
                      setLocalArea(item);
                      setActiveDropdown(null);
                    }}
                  >
                    <Text style={styles.dropdownRowText}>{item}</Text>
                    {localArea === item && <Check size={18} color="#F97316" strokeWidth={2.5} />}
                  </TouchableOpacity>
                ))}
            </ScrollView>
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
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
  backBtn: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginLeft: 8,
  },
  stepProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  stepItem: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepCircleActive: {
    backgroundColor: '#F97316',
  },
  stepCircleInactive: {
    backgroundColor: '#E2E8F0',
  },
  stepNumberActive: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  stepNumberInactive: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  stepLabelActive: {
    color: '#0F172A',
    fontWeight: '800',
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 8,
    marginBottom: 16,
  },
  stepLineActive: {
    backgroundColor: '#F97316',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  sectionHeader: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 16,
  },
  fieldBlock: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  subFieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  genderRow: {
    flexDirection: 'row',
    gap: 12,
  },
  genderPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  genderEmoji: {
    fontSize: 16,
  },
  pillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  eduPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  pillSelected: {
    borderColor: '#F97316',
    backgroundColor: '#FFF7ED',
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  pillTextSelected: {
    color: '#F97316',
    fontWeight: '700',
  },
  dropdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  dropdownValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    flex: 1,
    marginRight: 8,
  },
  placeholderText: {
    color: '#94A3B8',
    fontWeight: '400',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#0F172A',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#0F172A',
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  experienceDetailsContainer: {
    marginTop: 14,
    padding: 14,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  useLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  useLocText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F97316',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
  },
  chipsScroll: {
    flexGrow: 0,
    marginBottom: 10,
  },
  selectedRoleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
  },
  selectedRoleText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  infoText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F97316',
  },
  groupContainer: {
    marginBottom: 14,
  },
  groupHeader: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginBottom: 4,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  roleItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  roleCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.8,
    borderColor: '#64748B',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleCheckboxChecked: {
    borderColor: '#F97316',
    backgroundColor: '#F97316',
  },
  roleItemTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E293B',
  },
  resumeCard: {
    marginBottom: 12,
  },
  resumeCardHeader: {
    marginBottom: 10,
  },
  resumeTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  resumeSub: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
  },
  dashedResumeBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#F97316',
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadMainText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F97316',
    marginTop: 6,
  },
  uploadFormatSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  uploadedFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  uploadedFileName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  uploadedSuccessText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16A34A',
    marginTop: 2,
  },
  removeFileBtn: {
    padding: 6,
  },
  bottomFixedBar: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  actionBtn: {
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  modalOverlay: {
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  dropdownRowText: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '500',
  },
});
