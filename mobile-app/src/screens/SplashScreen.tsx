import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { ShieldCheck } from 'lucide-react';
import { Logo } from '../components/Logo';

export const SplashScreen: React.FC = () => {
  const { setCurrentStep, userProfile, roleLookingFor } = useApp();

  const goNext = () => {
    try {
      const raw = window.localStorage?.getItem('deliverhire_user_profile');
      const savedRole = window.localStorage?.getItem('deliverhire_role') || roleLookingFor;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.isRegistered && parsed?.name) {
          setCurrentStep(savedRole === 'hire' ? 'recruiter_dashboard' : 'main');
          return;
        }
      }
    } catch {}
    const prompted = typeof window !== 'undefined' && window.localStorage?.getItem('deliverhire_notification_prompted') === 'true';
    setCurrentStep(prompted ? 'state_select' : 'notification_prompt');
  };

  useEffect(() => {
    const timer = setTimeout(goNext, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={1}
      onPress={goNext}
    >
      {/* Center Brand Logo (Exact DeliverHire Website Logo) */}
      <View style={styles.centerBox}>
        <Logo size="lg" subtitle={true} />
      </View>

      {/* Bottom Trust Badge */}
      <View style={styles.bottomBadge}>
        <ShieldCheck size={20} color="#F97316" />
        <Text style={styles.bottomText}>India's Verified Delivery Hiring Platform</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 40,
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    alignItems: 'center',
    justifyContent: 'center',
  },
  playTriangle: {
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftWidth: 14,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#FFFFFF',
    marginLeft: 3,
  },
  logoTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  bottomBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bottomText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
});

