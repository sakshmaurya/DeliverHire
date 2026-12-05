import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useApp } from '../context/AppContext';
import { Bell, ShieldCheck } from 'lucide-react';

export const NotificationModal: React.FC = () => {
  const { currentStep, setCurrentStep } = useApp();

  const handleNext = () => {
    try {
      window.localStorage?.setItem('deliverhire_notification_prompted', 'true');
      window.AndroidBridge?.requestNotificationPermission?.();
    } catch {}
    setCurrentStep('state_select');
  };

  if (currentStep !== 'notification_prompt') return null;

  return (
    <View style={styles.container}>
      {/* Centered Modal Card */}
      <View style={styles.card}>
        <View style={styles.bellCircle}>
          <Bell size={32} color="#F97316" />
        </View>

        <Text style={styles.title}>
          Allow <Text style={{ fontWeight: '900', color: '#F97316' }}>DeliverHire</Text> to send you instant delivery job alerts?
        </Text>

        <View style={styles.buttonCol}>
          <TouchableOpacity style={styles.btnPill} onPress={handleNext} activeOpacity={0.8}>
            <Text style={styles.btnText}>ALLOW</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnPill} onPress={handleNext} activeOpacity={0.8}>
            <Text style={styles.btnText}>DON'T ALLOW</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Trust Badge */}
      <View style={styles.bottomBadge}>
        <ShieldCheck size={20} color="#F97316" />
        <Text style={styles.bottomText}>India's Verified Delivery Hiring Platform</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#64748B', // Dimmed backdrop as seen in reference image 2
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 'auto',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
  },
  bellCircle: {
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  buttonCol: {
    width: '100%',
    gap: 12,
  },
  btnPill: {
    width: '100%',
    backgroundColor: '#E0E7FF', // Light blue tint button matching image 2
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#1E293B',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bottomBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bottomText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E2E8F0',
  },
});

