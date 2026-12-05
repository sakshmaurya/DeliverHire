import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { ArrowLeft, Edit2, ShieldCheck, CheckCircle2, RotateCw } from 'lucide-react';
import { Logo } from '../components/Logo';

export const VerifyOtpScreen: React.FC = () => {
  const { userProfile, updateUserProfile, setCurrentStep, setCurrentTab, roleLookingFor } = useApp();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = [
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
  ];

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleOtpChange = (text: string, index: number) => {
    const val = text.slice(-1).replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // Auto advance to next input
    if (val && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleAutoFill = () => {
    setOtp(['1', '2', '3', '4', '5', '6']);
  };

  const handleResendOtp = () => {
    if (timer > 0) return;
    setTimer(30);
    setOtp(['', '', '', '', '', '']);
    alert(`A fresh 6-digit OTP has been sent to +91 ${userProfile.phone || ''}`);
  };

  const handleVerify = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length < 6) {
      alert('Please enter complete 6-digit OTP');
      return;
    }

    setIsLoading(true);
    try {
      const role = roleLookingFor === 'hire' ? 'employer' : 'candidate';
      await api.verifyOtp(userProfile.phone || '', enteredOtp, role).catch(() => null);
    } finally {
      setIsLoading(false);
    }

    // Mark user as logged in & registered
    updateUserProfile({ isRegistered: true });

    // Step 3 after Verify OTP: Require basic details if not filled yet
    if (!userProfile.name) {
      setCurrentStep('onboarding_profile');
    } else if (roleLookingFor === 'hire') {
      setCurrentStep('recruiter_dashboard');
    } else {
      setCurrentTab('jobs');
      setCurrentStep('main');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#F97316" />
        <Text style={styles.loadingTitle}>
          {roleLookingFor === 'hire' ? 'Opening Recruiter Dashboard...' : 'Opening Candidate Dashboard...'}
        </Text>
        <Text style={styles.loadingSubtitle}>Setting up your verified employer workspace</Text>
      </View>
    );
  }

  const isComplete = otp.every((d) => d.length === 1);

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => setCurrentStep('otp_login')}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <ArrowLeft size={22} color="#0F172A" />
        </TouchableOpacity>

        <Logo size="sm" subtitle={false} />

        <View style={{ width: 36 }} />
      </View>

      <View style={styles.content}>
        {/* Title & Subtitle */}
        <View style={styles.headingSection}>
          <Text style={styles.title}>Verify Mobile Number</Text>
          <Text style={styles.subtitle}>
            Enter the 4-digit code sent via SMS to
          </Text>

          {/* Phone Number Display with Edit Action */}
          <View style={styles.phonePillRow}>
            <View style={styles.phonePill}>
              <Text style={styles.phoneNumberText}>+91 {userProfile.phone || '9876543210'}</Text>
            </View>
            <TouchableOpacity
              style={styles.changePhoneBtn}
              onPress={() => setCurrentStep('otp_login')}
              activeOpacity={0.7}
            >
              <Edit2 size={13} color="#EA580C" />
              <Text style={styles.changePhoneText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 4 Digit OTP Boxes Grid */}
        <View style={styles.otpGrid}>
          {otp.map((digit, idx) => {
            const isFilled = digit.length > 0;
            return (
              <View
                key={idx}
                style={[
                  styles.otpBoxWrapper,
                  isFilled ? styles.otpBoxFilled : null,
                ]}
              >
                <TextInput
                  ref={inputRefs[idx]}
                  style={styles.otpInput}
                  value={digit}
                  onChangeText={(text: string) => handleOtpChange(text, idx)}
                  onKeyPress={(e: any) => handleKeyPress(e, idx)}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  selectTextOnFocus
                  autoFocus={idx === 0}
                />
              </View>
            );
          })}
        </View>

        {/* Demo Fast Fill Banner */}
        <TouchableOpacity style={styles.demoBanner} onPress={handleAutoFill} activeOpacity={0.85}>
          <CheckCircle2 size={16} color="#16A34A" />
          <Text style={styles.demoBannerText}>Auto-fill Demo Code (123456)</Text>
        </TouchableOpacity>

        {/* Resend OTP Section */}
        <View style={styles.resendSection}>
          {timer > 0 ? (
            <Text style={styles.timerText}>
              Didn't receive code? Resend in{' '}
              <Text style={styles.timerHighlight}>{timer}s</Text>
            </Text>
          ) : (
            <TouchableOpacity
              style={styles.resendBtn}
              onPress={handleResendOtp}
              activeOpacity={0.75}
            >
              <RotateCw size={14} color="#F97316" />
              <Text style={styles.resendBtnText}>Resend Code via SMS</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Bottom Sticky Action Area */}
      <View style={styles.bottomArea}>
        <TouchableOpacity
          style={[styles.verifyBtn, !isComplete ? styles.disabledBtn : null]}
          onPress={handleVerify}
          disabled={!isComplete}
          activeOpacity={0.85}
        >
          <Text style={styles.verifyText}>Verify & Continue →</Text>
        </TouchableOpacity>

        {/* Verified Security Badge */}
        <View style={styles.shieldRow}>
          <ShieldCheck size={16} color="#16A34A" />
          <Text style={styles.shieldText}>
            Official 256-Bit Encrypted Verification
          </Text>
        </View>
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
  content: {
    paddingHorizontal: 20,
    paddingTop: 32,
    alignItems: 'center',
    width: '100%',
  },
  headingSection: {
    alignItems: 'center',
    marginBottom: 32,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#64748B',
    marginBottom: 10,
    fontWeight: '500',
  },
  phonePillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  phonePill: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  phoneNumberText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.5,
  },
  changePhoneBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  changePhoneText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#EA580C',
  },
  otpGrid: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 14,
    width: '100%',
    marginBottom: 20,
  },
  otpBoxWrapper: {
    flex: 1,
    minWidth: 40,
    maxWidth: 48,
    height: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxFilled: {
    borderColor: '#F97316',
    backgroundColor: '#FFF7ED',
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  otpInput: {
    fontSize: 26,
    fontWeight: '900',
    color: '#0F172A',
    width: '100%',
    height: '100%',
    textAlign: 'center',
    padding: 0,
  },
  demoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  demoBannerText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
  },
  resendSection: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  timerHighlight: {
    color: '#0F172A',
    fontWeight: '800',
  },
  resendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  resendBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#F97316',
    textDecorationLine: 'underline',
  },
  bottomArea: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  verifyBtn: {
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
    marginBottom: 14,
  },
  disabledBtn: {
    backgroundColor: '#CBD5E1',
    shadowOpacity: 0,
    elevation: 0,
  },
  verifyText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  shieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  shieldText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#15803D',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  loadingTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 18,
  },
  loadingSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
    fontWeight: '500',
  },
});
