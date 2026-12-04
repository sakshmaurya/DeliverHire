import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking
} from 'react-native';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import {
  User,
  Phone,
  Briefcase,
  GraduationCap,
  Share2,
  ChevronRight,
  Edit2,
  PlusCircle,
  Upload,
  Zap,
  FileText
} from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const { userProfile, updateUserProfile, appliedJobIds, savedJobIds, setCurrentTab, setCurrentStep, roleLookingFor } = useApp();
  const [candStats, setCandStats] = useState<any>(null);
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [linkEmail, setLinkEmail] = useState('');
  const [linkPass, setLinkPass] = useState('');
  const [linkMsg, setLinkMsg] = useState('');
  const [editSection, setEditSection] = useState<'about' | 'experience' | 'roles' | 'skills' | null>(null);
  const [draftName, setDraftName] = useState(userProfile.name || '');
  const [draftAge, setDraftAge] = useState(String(userProfile.age || ''));
  const [draftGender, setDraftGender] = useState(userProfile.gender || '');
  const [draftEducation, setDraftEducation] = useState(userProfile.education || '');
  const [draftCourse, setDraftCourse] = useState(userProfile.course || '');
  const [draftPassingYear, setDraftPassingYear] = useState((userProfile as any).passingYear || '');
  const [draftCity, setDraftCity] = useState(userProfile.locality || '');
  const [draftExp, setDraftExp] = useState(userProfile.experience || '');
  const [draftRoles, setDraftRoles] = useState((userProfile.jobRoles || []).join(', '));
  const [draftSkills, setDraftSkills] = useState((userProfile.skills || []).join(', '));

  const openEditSection = (section: 'about' | 'experience' | 'roles' | 'skills') => {
    setDraftName(userProfile.name || '');
    setDraftAge(String(userProfile.age || ''));
    setDraftGender(userProfile.gender || '');
    setDraftEducation(userProfile.education || '');
    setDraftCourse(userProfile.course || '');
    setDraftPassingYear((userProfile as any).passingYear || '');
    setDraftCity(userProfile.locality || '');
    setDraftExp(userProfile.experience || '');
    setDraftRoles((userProfile.jobRoles || []).join(', '));
    setDraftSkills((userProfile.skills || []).join(', '));
    setEditSection(section);
  };

  const handleSaveSection = async () => {
    if (editSection === 'about') {
      const updates: any = {
        name: draftName,
        age: parseInt(draftAge, 10) || undefined,
        gender: draftGender,
        education: draftEducation,
        course: draftCourse,
        passingYear: draftPassingYear,
        locality: draftCity,
      };
      updateUserProfile(updates);
      await api.updateCandidateProfile(updates).catch(() => {});
    } else if (editSection === 'experience') {
      updateUserProfile({ experience: draftExp });
      await api.updateCandidateProfile({ experience: draftExp }).catch(() => {});
    } else if (editSection === 'roles') {
      const arr = draftRoles.split(',').map((s) => s.trim()).filter(Boolean);
      updateUserProfile({ jobRoles: arr });
      await api.updateCandidateProfile({ jobRoles: arr }).catch(() => {});
    } else if (editSection === 'skills') {
      const arr = draftSkills.split(',').map((s) => s.trim()).filter(Boolean);
      updateUserProfile({ skills: arr });
      await api.updateCandidateProfile({ skills: arr }).catch(() => {});
    }
    setEditSection(null);
  };

  const handleLinkCreds = async () => {
    if (!linkEmail.trim() || linkPass.length < 6) {
      setLinkMsg('Enter valid email & min 6-char password.');
      return;
    }
    try {
      const res = await api.linkCredentials(linkEmail.trim(), linkPass);
      setLinkMsg(res?.success ? '✓ Email & Password linked!' : (res?.message || 'Failed to link.'));
      if (res?.success) { setLinkEmail(''); setLinkPass(''); }
    } catch {
      setLinkMsg('Failed to link credentials.');
    }
  };

  const handlePickAvatar = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target?.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        setAvatarUri(url);
      }
    };
    input.click();
  };

  useEffect(() => {
    if (roleLookingFor !== 'hire') {
      api.getCandidateDashboard()
        .then((res) => { if (res?.stats) setCandStats(res.stats); })
        .catch(() => {});
    }
  }, [roleLookingFor]);

  if (roleLookingFor === 'hire') {
    return (
      <View style={styles.container}>
        <Header />
        <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#E2E8F0', gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 52, height: 52, borderRadius: 999, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
                <Briefcase size={24} color="#F97316" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 18, fontWeight: '800', color: '#0F172A' }}>
                  {userProfile.name || 'DeliverHire Employer'}
                </Text>
                <Text style={{ fontSize: 13, color: '#64748B', marginTop: 2 }}>
                  Verified Recruiter • {userProfile.locality || 'Mumbai'}
                </Text>
              </View>
            </View>
            <View style={{ borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 12, marginTop: 6, gap: 6 }}>
              <Text style={{ fontSize: 13, color: '#334155', fontWeight: '600' }}>
                📱 Registered Mobile: +91 {userProfile.phone || '9876543210'}
              </Text>
              <Text style={{ fontSize: 13, color: '#334155', fontWeight: '600' }}>
                📍 Primary Hiring City: {userProfile.state || 'Mumbai'}
              </Text>
              <Text style={{ fontSize: 13, color: '#16A34A', fontWeight: '700' }}>
                ✓ KYC & Company Verification Active
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setCurrentStep('recruiter_dashboard')}
            style={{ backgroundColor: '#F97316', borderRadius: 14, paddingVertical: 14, alignItems: 'center' }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '800' }}>
              Back to Employer Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setCurrentStep('post_job')}
            style={{ backgroundColor: '#0F172A', borderRadius: 14, paddingVertical: 14, alignItems: 'center' }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '800' }}>
              + Post a New Job
            </Text>
          </TouchableOpacity>
        </ScrollView>

      {/* Section-Specific Inline Edit Modal */}
      {editSection && (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.55)', justifyContent: 'center', padding: 20, zIndex: 50 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18, gap: 12 }}>
            <Text style={{ fontSize: 17, fontWeight: '800', color: '#0F172A', textTransform: 'capitalize' }}>
              Edit {editSection}
            </Text>
            {editSection === 'about' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: '60vh', overflowY: 'auto' }}>
                <input value={draftName} onChange={(e) => setDraftName(e.target.value)} placeholder="Full Name" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                <div style={{ display: 'flex', gap: 8, width: '100%' }}>
                  <input value={draftAge} onChange={(e) => setDraftAge(e.target.value)} placeholder="Age (e.g. 24)" style={{ flex: 1, minWidth: 0, width: '100%', border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                  <input value={draftPassingYear} onChange={(e) => setDraftPassingYear(e.target.value)} placeholder="Passing Year (e.g. 2022)" style={{ flex: 1, minWidth: 0, width: '100%', border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Gender</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['Male', 'Female', 'Other'].map((g) => (
                      <button key={g} type="button" onClick={() => setDraftGender(g)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: draftGender === g ? '#F97316' : '#CBD5E1', backgroundColor: draftGender === g ? '#FFF7ED' : '#FFFFFF', color: draftGender === g ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{g}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Education</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['Below 10th', '10th Pass', '12th Pass', 'ITI / Diploma', 'Graduate', 'Post Graduate'].map((edu) => (
                      <button key={edu} type="button" onClick={() => setDraftEducation(edu)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: draftEducation === edu ? '#F97316' : '#CBD5E1', backgroundColor: draftEducation === edu ? '#FFF7ED' : '#FFFFFF', color: draftEducation === edu ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{edu}</button>
                    ))}
                  </div>
                </div>
                <input value={draftCourse} onChange={(e) => setDraftCourse(e.target.value)} placeholder="Course / Stream (e.g. B.Com, BA, Science)" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                <input value={draftCity} onChange={(e) => setDraftCity(e.target.value)} placeholder="Locality & City (e.g. Andheri West, Mumbai)" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            {editSection === 'experience' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['Fresher', '0 - 6 Months', '6 - 12 Months', '1 - 2 Years', '2 - 5 Years', '5+ Years'].map((exp) => (
                    <button key={exp} type="button" onClick={() => setDraftExp(exp)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: draftExp === exp ? '#F97316' : '#CBD5E1', backgroundColor: draftExp === exp ? '#FFF7ED' : '#FFFFFF', color: draftExp === exp ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{exp}</button>
                  ))}
                </div>
                <input value={draftExp} onChange={(e) => setDraftExp(e.target.value)} placeholder="Or type custom experience (e.g. 18 Months)" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            {editSection === 'roles' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['Delivery Executive', 'Bike Rider', 'Warehouse Associate', 'Picker / Packer', 'Driver', 'Loader', 'Field Sales', 'Hub Operations'].map((role) => {
                    const current = draftRoles.split(',').map((s) => s.trim()).filter(Boolean);
                    const active = current.includes(role);
                    const toggle = () => {
                      const next = active ? current.filter((r) => r !== role) : [...current, role];
                      setDraftRoles(next.join(', '));
                    };
                    return (
                      <button key={role} type="button" onClick={toggle} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: active ? '#F97316' : '#CBD5E1', backgroundColor: active ? '#FFF7ED' : '#FFFFFF', color: active ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{role}</button>
                    );
                  })}
                </div>
                <input value={draftRoles} onChange={(e) => setDraftRoles(e.target.value)} placeholder="Or type comma-separated roles" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            {editSection === 'skills' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['Two-Wheeler', 'Valid Driving Licence', 'Smartphone & Maps', 'Hindi', 'English', 'Customer Handling', 'Cash Handling', 'Loading / Unloading'].map((skill) => {
                    const current = draftSkills.split(',').map((s) => s.trim()).filter(Boolean);
                    const active = current.includes(skill);
                    const toggle = () => {
                      const next = active ? current.filter((sk) => sk !== skill) : [...current, skill];
                      setDraftSkills(next.join(', '));
                    };
                    return (
                      <button key={skill} type="button" onClick={toggle} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: active ? '#F97316' : '#CBD5E1', backgroundColor: active ? '#FFF7ED' : '#FFFFFF', color: active ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{skill}</button>
                    );
                  })}
                </div>
                <input value={draftSkills} onChange={(e) => setDraftSkills(e.target.value)} placeholder="Or type comma-separated skills" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity onPress={() => setEditSection(null)} style={{ flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center' }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#475569' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSaveSection} style={{ flex: 1, paddingVertical: 10, borderRadius: 10, backgroundColor: '#F97316', alignItems: 'center' }}>
                <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
      </View>
    );
  }

  const handleEditProfile = () => {
    // Open the exact 3-step basic profile form for editing
    setCurrentStep('onboarding_profile');
  };

  const handleShareProfile = async () => {
    try {
      const shareText = `*DeliverHire Verified Profile - ${userProfile.name || 'Delivery Candidate'}*
📱 Mobile: +91 ${userProfile.phone || '-'}
🎓 Education: ${userProfile.education || '-'} ${userProfile.course ? `(${userProfile.course})` : ''}
💼 Experience: ${userProfile.experience || '-'}
📍 City/Locality: ${userProfile.locality || '-'}, ${userProfile.state || ''}
🛵 Vehicle: Two-Wheeler Active (Bike/Scooter)
🪪 Licence: Valid Indian Driving Licence
${userProfile.jobRoles.length > 0 ? `🛠️ Preferred Roles: ${userProfile.jobRoles.join(', ')}` : ''}

_Verified Delivery Candidate on DeliverHire App_`;

      const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
      Linking.openURL(waUrl).catch(() => window.open(waUrl, '_blank'));
    } catch (e) {
      // ignore
    }
  };

  const handleResumeUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx';
    input.onchange = async (e: any) => {
      const file = e.target?.files?.[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) {
        alert('Resume must be under 5 MB.');
        return;
      }
      updateUserProfile({ resumeName: file.name });
      try {
        const res = await api.uploadCandidateResume(file);
        if (res?.success) {
          const dash = await api.getCandidateDashboard().catch(() => null);
          if (dash?.stats) setCandStats(dash.stats);
        }
      } catch {}
    };
    input.click();
  };

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Top Blue Gradient Hero Card (Matching Image 7) */}
        <View style={styles.heroCard}>
          {/* Avatar with Edit Badge */}
          <TouchableOpacity style={styles.avatarRow} onPress={handlePickAvatar} activeOpacity={0.8}>
            <View style={styles.avatarBox}>
              {(userProfile as any).avatarUri ? (
                <img src={(userProfile as any).avatarUri} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: 999, objectFit: 'cover' }} />
              ) : (
                <User size={36} color="#94A3B8" />
              )}
              <View style={styles.avatarEditBadge}>
                <Edit2 size={10} color="#F97316" />
              </View>
            </View>
          </TouchableOpacity>

          {/* Name & Details */}
          <TouchableOpacity style={styles.nameRow} onPress={() => openEditSection('about')} activeOpacity={0.8}>
            <Text style={styles.userName}>{userProfile.name || 'Tap to Add Name'}</Text>
            
          </TouchableOpacity>

          {/* Contact & Meta */}
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Phone size={13} color="#FED7AA" />
              <Text style={styles.metaText}>{userProfile.phone ? `+91 ${userProfile.phone}` : 'Add phone'}</Text>
            </View>
            <View style={styles.metaItem}>
              <Briefcase size={13} color="#FED7AA" />
              <Text style={styles.metaText}>{userProfile.experience || 'Add experience'}</Text>
            </View>
          </View>

          <View style={[styles.metaRow, { marginTop: 4 }]}>
            <View style={styles.metaItem}>
              <GraduationCap size={14} color="#FED7AA" />
              <Text style={styles.metaText}>{userProfile.education || 'Add education'}</Text>
            </View>
          </View>

          {/* Share Profile CTA */}
          <TouchableOpacity
            style={styles.shareProfileBtn}
            onPress={handleShareProfile}
            activeOpacity={0.8}
          >
            <Share2 size={16} color="#FFFFFF" />
            <Text style={styles.shareProfileText}>Share profile</Text>
          </TouchableOpacity>
        </View>

        {/* 2 Quick Counters: Contacted jobs & Saved jobs */}
        <View style={styles.countersRow}>
          <TouchableOpacity
            style={styles.counterCard}
            onPress={() => setCurrentTab('applies')}
            activeOpacity={0.7}
          >
            <View style={styles.counterHeader}>
              <Text style={styles.counterTitle}>Contacted jobs</Text>
              <ChevronRight size={16} color="#F97316" />
            </View>
            <Text style={styles.counterNum}>{appliedJobIds.length}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.counterCard}
            onPress={() => setCurrentTab('saved')}
            activeOpacity={0.7}
          >
            <View style={styles.counterHeader}>
              <Text style={styles.counterTitle}>Saved jobs</Text>
              <ChevronRight size={16} color="#F97316" />
            </View>
            <Text style={styles.counterNum}>{savedJobIds.length}</Text>
          </TouchableOpacity>
        </View>

        {/* About Me Section (Matching Image 7) */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <TouchableOpacity onPress={() => openEditSection('about')} activeOpacity={0.7} style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA', flexShrink: 0 }}>
              <Edit2 size={14} color="#F97316" />
              <Text style={{ fontSize: 13, fontWeight: '600', color: '#F97316' }}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.grid2Col}>
            <View style={styles.gridCol}>
              <Text style={styles.gridKey}>Age</Text>
              <Text style={styles.gridVal}>{userProfile.age ? `${userProfile.age} yrs` : '-'}</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.gridKey}>Gender</Text>
              <Text style={styles.gridVal}>{userProfile.gender || '-'}</Text>
            </View>
          </View>

          <View style={styles.grid2Col}>
            <View style={styles.gridCol}>
              <Text style={styles.gridKey}>Education</Text>
              <Text style={styles.gridVal}>{userProfile.education || '-'}</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.gridKey}>Course</Text>
              <Text style={styles.gridVal}>{userProfile.course || '-'}</Text>
            </View>
          </View>

          <View style={styles.grid2Col}>
            <View style={styles.gridCol}>
              <Text style={styles.gridKey}>Work Experience</Text>
              <Text style={styles.gridVal}>{userProfile.experience || '-'}</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.gridKey}>Passing Year</Text>
              <Text style={styles.gridVal}>{userProfile.courseCompletedYear || '-'}</Text>
            </View>
          </View>

          <View style={{ marginTop: 12 }}>
            <Text style={styles.gridKey}>Locality & City</Text>
            <Text style={styles.gridVal}>{userProfile.locality || '-'}</Text>
          </View>
        </View>

        {/* Complete Tasks Promo Card (Matching Image 7 bottom) */}
        <View style={styles.tasksBanner}>
          <View style={styles.tasksHeader}>
            <Zap size={18} color="#F97316" fill="#F97316" />
            <Text style={styles.tasksTitle}>Complete tasks and land fast jobs</Text>
          </View>

          {/* Naukri-style Profile Strength & Summary Hero Card */}
          <View style={{ backgroundColor: '#0F172A', borderRadius: 18, padding: 16, marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '800' }}>
                  {userProfile.name || 'Delivery Candidate'}
                </Text>
                <Text style={{ color: '#CBD5E1', fontSize: 12, marginTop: 2 }}>
                  📍 {userProfile.locality || userProfile.state || 'Mumbai'} • Verified Profile
                </Text>
              </View>
              <View style={{ backgroundColor: 'rgba(249, 115, 22, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 }}>
                <Text style={{ color: '#F97316', fontSize: 12, fontWeight: '800' }}>
                  {candStats?.profile_completion ?? 85}% Complete
                </Text>
              </View>
            </View>
            <View style={{ height: 6, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 999, marginTop: 12, overflow: 'hidden' }}>
              <View style={{ height: '100%', width: `${candStats?.profile_completion ?? 85}%`, backgroundColor: '#F97316', borderRadius: 999 }} />
            </View>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
              {[
                { label: 'Applied', val: candStats?.applied_jobs ?? appliedJobIds.length },
                { label: 'Shortlisted', val: candStats?.shortlisted ?? 0 },
                { label: 'Saved', val: candStats?.saved_jobs ?? savedJobIds.length },
              ].map((s) => (
                <View key={s.label} style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: 8, alignItems: 'center' }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '900' }}>{s.val}</Text>
                  <Text style={{ color: '#CBD5E1', fontSize: 11, fontWeight: '600' }}>{s.label}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity
              onPress={handleEditProfile}
              activeOpacity={0.8}
              style={{ backgroundColor: '#F97316', borderRadius: 12, paddingVertical: 10, alignItems: 'center', marginTop: 12 }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '800' }}>Edit Profile</Text>
            </TouchableOpacity>
          </View>

          
        </View>

        {/* Detailed Profile Sections (Matching Image 8) */}
        <View style={styles.sectionCard}>
          {/* Total Work Experience */}
          <TouchableOpacity style={styles.accordionRow} onPress={() => openEditSection('experience')} activeOpacity={0.7}>
            <View style={{ flex: 1 }}>
              <Text style={styles.accordionTitle}>Total Work Experience</Text>
              <Text style={styles.accordionSub}>
                {userProfile.experience ? `Current: ${userProfile.experience}` : 'Add Total Work Experience'}
              </Text>
            </View>
            <PlusCircle size={22} color="#F97316" />
          </TouchableOpacity>

          {/* Job Roles */}
          <TouchableOpacity style={styles.accordionRow} onPress={() => openEditSection('roles')} activeOpacity={0.7}>
            <View style={{ flex: 1 }}>
              <Text style={styles.accordionTitle}>Job Roles</Text>
              <Text style={styles.accordionSub}>
                {userProfile.jobRoles.length > 0
                  ? `Your selected Job roles: ${userProfile.jobRoles.join(', ')}`
                  : 'Add your preferred job roles (Tap to choose)'}
              </Text>
            </View>
            <PlusCircle size={22} color="#F97316" />
          </TouchableOpacity>

          {/* Skills */}
          <TouchableOpacity style={styles.accordionRow} onPress={() => openEditSection('skills')} activeOpacity={0.7}>
            <View style={{ flex: 1 }}>
              <Text style={styles.accordionTitle}>Skills</Text>
              <Text style={styles.accordionSub}>
                {userProfile.skills && userProfile.skills.length > 0
                  ? `Your skills: ${userProfile.skills.join(', ')}`
                  : 'Add skills to match top job postings'}
              </Text>
            </View>
            <PlusCircle size={22} color="#F97316" />
          </TouchableOpacity>

          {/* Account Login (Email & Password Linking) */}
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#E2E8F0', gap: 8, marginBottom: 14 }}>
            <Text style={styles.accordionTitle}>Account Login (Email & Password)</Text>
            {linkMsg ? <Text style={{ fontSize: 12, fontWeight: '700', color: '#F97316' }}>{linkMsg}</Text> : null}
            <input
              type="email"
              value={linkEmail}
              onChange={(e) => setLinkEmail(e.target.value)}
              placeholder="Enter email address"
              style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 13 }}
            />
            <input
              type="password"
              value={linkPass}
              onChange={(e) => setLinkPass(e.target.value)}
              placeholder="Set password (min 6 chars)"
              style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 13 }}
            />
            <TouchableOpacity onPress={handleLinkCreds} style={{ backgroundColor: '#0F172A', borderRadius: 10, paddingVertical: 10, alignItems: 'center' }}>
              <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800' }}>Save Email & Password</Text>
            </TouchableOpacity>
          </View>

          {/* Upload Resume (Dashed Box matching Image 8) */}
          <View style={{ marginTop: 18 }}>
            <Text style={styles.accordionTitle}>Upload Resume</Text>

            <TouchableOpacity style={styles.dashedUploadBox} onPress={handleResumeUpload} activeOpacity={0.8}>
              {userProfile.resumeName ? (
                <View style={styles.uploadRow}>
                  <FileText size={22} color="#F97316" />
                  <Text style={styles.uploadText}>{userProfile.resumeName}</Text>
                  <Text style={styles.uploadChangeLink}>Tap to change</Text>
                </View>
              ) : (
                <>
                  <View style={styles.uploadRow}>
                    <Upload size={18} color="#F97316" />
                    <Text style={styles.uploadText}>Upload Resume</Text>
                  </View>
                  <Text style={styles.uploadSub}>Format: pdf, doc, docx | Max file size: 5 MB</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Section-Specific Inline Edit Modal */}
      {editSection && (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.55)', justifyContent: 'center', padding: 20, zIndex: 50 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18, gap: 12 }}>
            <Text style={{ fontSize: 17, fontWeight: '800', color: '#0F172A', textTransform: 'capitalize' }}>
              Edit {editSection}
            </Text>
            {editSection === 'about' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: '60vh', overflowY: 'auto' }}>
                <input value={draftName} onChange={(e) => setDraftName(e.target.value)} placeholder="Full Name" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                <div style={{ display: 'flex', gap: 8, width: '100%' }}>
                  <input value={draftAge} onChange={(e) => setDraftAge(e.target.value)} placeholder="Age (e.g. 24)" style={{ flex: 1, minWidth: 0, width: '100%', border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                  <input value={draftPassingYear} onChange={(e) => setDraftPassingYear(e.target.value)} placeholder="Passing Year (e.g. 2022)" style={{ flex: 1, minWidth: 0, width: '100%', border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Gender</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['Male', 'Female', 'Other'].map((g) => (
                      <button key={g} type="button" onClick={() => setDraftGender(g)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: draftGender === g ? '#F97316' : '#CBD5E1', backgroundColor: draftGender === g ? '#FFF7ED' : '#FFFFFF', color: draftGender === g ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{g}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>Education</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['Below 10th', '10th Pass', '12th Pass', 'ITI / Diploma', 'Graduate', 'Post Graduate'].map((edu) => (
                      <button key={edu} type="button" onClick={() => setDraftEducation(edu)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: draftEducation === edu ? '#F97316' : '#CBD5E1', backgroundColor: draftEducation === edu ? '#FFF7ED' : '#FFFFFF', color: draftEducation === edu ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{edu}</button>
                    ))}
                  </div>
                </div>
                <input value={draftCourse} onChange={(e) => setDraftCourse(e.target.value)} placeholder="Course / Stream (e.g. B.Com, BA, Science)" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
                <input value={draftCity} onChange={(e) => setDraftCity(e.target.value)} placeholder="Locality & City (e.g. Andheri West, Mumbai)" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            {editSection === 'experience' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['Fresher', '0 - 6 Months', '6 - 12 Months', '1 - 2 Years', '2 - 5 Years', '5+ Years'].map((exp) => (
                    <button key={exp} type="button" onClick={() => setDraftExp(exp)} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: draftExp === exp ? '#F97316' : '#CBD5E1', backgroundColor: draftExp === exp ? '#FFF7ED' : '#FFFFFF', color: draftExp === exp ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{exp}</button>
                  ))}
                </div>
                <input value={draftExp} onChange={(e) => setDraftExp(e.target.value)} placeholder="Or type custom experience (e.g. 18 Months)" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            {editSection === 'roles' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['Delivery Executive', 'Bike Rider', 'Warehouse Associate', 'Picker / Packer', 'Driver', 'Loader', 'Field Sales', 'Hub Operations'].map((role) => {
                    const current = draftRoles.split(',').map((s) => s.trim()).filter(Boolean);
                    const active = current.includes(role);
                    const toggle = () => {
                      const next = active ? current.filter((r) => r !== role) : [...current, role];
                      setDraftRoles(next.join(', '));
                    };
                    return (
                      <button key={role} type="button" onClick={toggle} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: active ? '#F97316' : '#CBD5E1', backgroundColor: active ? '#FFF7ED' : '#FFFFFF', color: active ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{role}</button>
                    );
                  })}
                </div>
                <input value={draftRoles} onChange={(e) => setDraftRoles(e.target.value)} placeholder="Or type comma-separated roles" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            {editSection === 'skills' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['Two-Wheeler', 'Valid Driving Licence', 'Smartphone & Maps', 'Hindi', 'English', 'Customer Handling', 'Cash Handling', 'Loading / Unloading'].map((skill) => {
                    const current = draftSkills.split(',').map((s) => s.trim()).filter(Boolean);
                    const active = current.includes(skill);
                    const toggle = () => {
                      const next = active ? current.filter((sk) => sk !== skill) : [...current, skill];
                      setDraftSkills(next.join(', '));
                    };
                    return (
                      <button key={skill} type="button" onClick={toggle} style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid', borderColor: active ? '#F97316' : '#CBD5E1', backgroundColor: active ? '#FFF7ED' : '#FFFFFF', color: active ? '#EA580C' : '#334155', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{skill}</button>
                    );
                  })}
                </div>
                <input value={draftSkills} onChange={(e) => setDraftSkills(e.target.value)} placeholder="Or type comma-separated skills" style={{ border: '1px solid #CBD5E1', borderRadius: 10, padding: '8px 12px', fontSize: 14 }} />
              </div>
            )}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity onPress={() => setEditSection(null)} style={{ flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center' }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#475569' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSaveSection} style={{ flex: 1, paddingVertical: 10, borderRadius: 10, backgroundColor: '#F97316', alignItems: 'center' }}>
                <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    paddingBottom: 80,
  },
  heroCard: {
    backgroundColor: '#F97316',
    padding: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  avatarRow: {
    marginBottom: 12,
  },
  avatarBox: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: '#FFEDD5',
    fontWeight: '500',
  },
  shareProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  shareProfileText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  countersRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
  },
  counterCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  counterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  counterTitle: {
    fontSize: 13,
    color: '#F97316',
    fontWeight: '700',
  },
  counterNum: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  grid2Col: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  gridCol: {
    width: '48%',
  },
  gridKey: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  gridVal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  tasksBanner: {
    backgroundColor: '#FFF7ED',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  tasksHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  tasksTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  tasksScroll: {
    flexGrow: 0,
  },
  taskPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F97316',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginRight: 10,
  },
  taskPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },
  accordionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  accordionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  accordionSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 18,
  },
  dashedUploadBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#F97316',
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  uploadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  uploadText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
  },
  uploadChangeLink: {
    fontSize: 12,
    color: '#64748B',
    textDecorationLine: 'underline',
    marginLeft: 6,
  },
  uploadSub: {
    fontSize: 11,
    color: '#64748B',
  },
});
