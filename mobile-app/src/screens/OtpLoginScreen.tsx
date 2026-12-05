import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { Check, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { Logo } from '../components/Logo';

export const OtpLoginScreen: React.FC = () => {
  const { userProfile, updateUserProfile, setCurrentStep, roleLookingFor } = useApp();
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(true);

  const handleSendOtp = () => {
    if (phone.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    const r = roleLookingFor || 'job';
    try { window.localStorage?.setItem('deliverhire_role', r); } catch {}
    const savedRaw = typeof window !== 'undefined' && window.localStorage
      ? window.localStorage.getItem(`deliverhire_profile_${r}_${phone}`)
      : null;
    if (savedRaw) {
      try {
        const saved = JSON.parse(savedRaw);
        updateUserProfile({ ...saved, phone });
      } catch {
        updateUserProfile({ phone });
      }
    } else if (phone !== userProfile.phone) {
      updateUserProfile({
        phone,
        name: '',
        isRegistered: false,
        age: undefined,
        gender: undefined,
        education: undefined,
        course: undefined,
        courseCompletedYear: undefined,
        experience: undefined,
        skills: [],
        resumeName: undefined,
      });
    } else {
      updateUserProfile({ phone });
    }
    setCurrentStep('otp_verify');
  };

  const isHire = roleLookingFor === 'hire';

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => setCurrentStep('state_select')}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <ArrowLeft size={22} color="#0F172A" />
        </TouchableOpacity>

        <Logo size="sm" subtitle={false} />

        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Role Badge Indicator */}
        <View style={styles.roleBadgeContainer}>
          <View style={styles.roleBadge}>
            <Sparkles size={13} color="#C2410C" />
            <Text style={styles.roleBadgeText}>
              DELIVERHIRE VERIFIED HIRING & JOBS
            </Text>
          </View>
        </View>

        {/* Hero Title & Subtitle */}
        <View style={styles.headingSection}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: isHire ? '#FFF7ED' : '#EFF6FF', borderWidth: 1, borderColor: isHire ? '#FED7AA' : '#BFDBFE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginBottom: 8 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: isHire ? '#EA580C' : '#2563EB', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              {isHire ? 'Employer / Recruiter Login' : 'Job Seeker Login'}
            </Text>
          </View>
          <Text style={styles.title}>
            Login / Sign in with OTP
          </Text>
          <Text style={styles.subtitle}>
            Enter your mobile number to get access to 1 lakh+ delivery jobs & verified candidates across India
          </Text>
        </View>

        {/* Input Card Container */}
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Mobile Number</Text>
          <View style={styles.phoneInputRow}>
            {/* Country Flag & Code */}
            <View style={styles.countryCodeBox}>
              <Text style={styles.flagIcon}>🇮🇳</Text>
              <Text style={styles.countryCodeText}>+91</Text>
              <View style={styles.codeDivider} />
            </View>

            {/* Phone Number Input */}
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={(text: string) => setPhone(text.replace(/[^0-9]/g, ''))}
              keyboardType="phone-pad"
              maxLength={10}
              placeholder="Enter 10-digit number"
              placeholderTextColor="#94A3B8"
              autoFocus={true}
            />

            {phone.length === 10 && (
              <View style={styles.validCheck}>
                <Check size={14} color="#FFFFFF" strokeWidth={3} />
              </View>
            )}
          </View>

          <Text style={styles.inputHelperText}>
            We'll send a 6-digit verification code (OTP) via SMS
          </Text>
        </View>

        {/* Trust Badges Strip */}
        <View style={styles.trustStrip}>
          <View style={styles.trustItem}>
            <ShieldCheck size={16} color="#16A34A" />
            <Text style={styles.trustText}>100% Free & Direct Contact</Text>
          </View>
          <View style={styles.trustDot} />
          <View style={styles.trustItem}>
            <Text style={styles.trustText}>No Middlemen or Fees</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Area */}
      <View style={styles.bottomArea}>
        {/* Terms & Privacy Consent */}
        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgreed(!agreed)}
          activeOpacity={0.8}
        >
          <View style={[styles.checkbox, agreed ? styles.checkedBox : null]}>
            {agreed && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
          </View>
          <Text style={styles.consentText}>
            By continuing, you agree to DeliverHire's{' '}
            <Text style={styles.linkText}>Terms of Service</Text> &{' '}
            <Text style={styles.linkText}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        {/* Send OTP Primary Action Button */}
        <TouchableOpacity
          style={[
            styles.sendOtpBtn,
            phone.length < 10 || !agreed ? styles.disabledBtn : null,
          ]}
          onPress={handleSendOtp}
          disabled={phone.length < 10 || !agreed}
          activeOpacity={0.85}
        >
          <Text style={styles.sendOtpText}>
            {phone.length === 10 ? 'Send OTP →' : 'Enter 10-digit Mobile Number'}
          </Text>
        </TouchableOpacity>
      </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
  },
  roleBadgeContainer: {
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  roleBadgeHire: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  roleBadgeJob: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  roleBadgeText: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  roleBadgeTextHire: {
    color: '#C2410C',
  },
  roleBadgeTextJob: {
    color: '#047857',
  },
  headingSection: {
    marginBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
    lineHeight: 30,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#64748B',
    lineHeight: 20,
    fontWeight: '500',
  },
  inputCard: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.8,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
  },
  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 10,
  },
  flagIcon: {
    fontSize: 16,
  },
  countryCodeText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  codeDivider: {
    width: 1,
    height: 22,
    backgroundColor: '#CBD5E1',
    marginLeft: 4,
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    paddingHorizontal: 10,
    height: '100%',
  },
  validCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputHelperText: {
    fontSize: 11.5,
    color: '#94A3B8',
    marginTop: 8,
    fontWeight: '500',
  },
  trustStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCFCE7',
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#15803D',
  },
  trustDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#86EFAC',
  },
  bottomArea: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 14,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.8,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkedBox: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },
  consentText: {
    fontSize: 11.5,
    color: '#64748B',
    flex: 1,
    lineHeight: 17,
  },
  linkText: {
    color: '#EA580C',
    fontWeight: '700',
  },
  sendOtpBtn: {
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  disabledBtn: {
    backgroundColor: '#CBD5E1',
    shadowOpacity: 0,
    elevation: 0,
  },
  sendOtpText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
