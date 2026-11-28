import React from 'react';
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
    input.onchange = (e: any) => {
      const file = e.target?.files?.[0];
      if (file) {
        updateUserProfile({ resumeName: file.name });
      }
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
          <TouchableOpacity style={styles.avatarRow} onPress={handleEditProfile} activeOpacity={0.8}>
            <View style={styles.avatarBox}>
              <User size={36} color="#94A3B8" />
              <View style={styles.avatarEditBadge}>
                <Edit2 size={10} color="#F97316" />
              </View>
            </View>
          </TouchableOpacity>

          {/* Name & Details */}
          <TouchableOpacity style={styles.nameRow} onPress={handleEditProfile} activeOpacity={0.8}>
            <Text style={styles.userName}>{userProfile.name || 'Tap to Add Name'}</Text>
            <Edit2 size={16} color="#FFFFFF" />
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
            <TouchableOpacity onPress={handleEditProfile} activeOpacity={0.7}>
              <Edit2 size={16} color="#F97316" />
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

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tasksScroll}>
            <TouchableOpacity style={styles.taskPill} onPress={handleEditProfile} activeOpacity={0.7}>
              <Text style={styles.taskPillText}>Edit Preferred job types</Text>
              <ChevronRight size={14} color="#F97316" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.taskPill} onPress={handleEditProfile} activeOpacity={0.7}>
              <Text style={styles.taskPillText}>Edit Skills & Languages</Text>
              <ChevronRight size={14} color="#F97316" />
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Detailed Profile Sections (Matching Image 8) */}
        <View style={styles.sectionCard}>
          {/* Total Work Experience */}
          <TouchableOpacity style={styles.accordionRow} onPress={handleEditProfile} activeOpacity={0.7}>
            <View style={{ flex: 1 }}>
              <Text style={styles.accordionTitle}>Total Work Experience</Text>
              <Text style={styles.accordionSub}>
                {userProfile.experience ? `Current: ${userProfile.experience}` : 'Add Total Work Experience'}
              </Text>
            </View>
            <PlusCircle size={22} color="#F97316" />
          </TouchableOpacity>

          {/* Job Roles */}
          <TouchableOpacity style={styles.accordionRow} onPress={handleEditProfile} activeOpacity={0.7}>
            <View style={{ flex: 1 }}>
              <Text style={styles.accordionTitle}>Job Roles</Text>
              <Text style={styles.accordionSub}>
                {userProfile.jobRoles.length > 0
                  ? `Your selected Job roles: ${userProfile.jobRoles.join(', ')}`
                  : 'Add your preferred job roles (Tap to choose)'}
              </Text>
            </View>
            <Edit2 size={18} color="#F97316" />
          </TouchableOpacity>

          {/* Skills */}
          <TouchableOpacity style={styles.accordionRow} onPress={handleEditProfile} activeOpacity={0.7}>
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
