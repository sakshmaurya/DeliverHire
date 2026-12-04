import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Briefcase, Building2 } from 'lucide-react';

export const RoleSelectionScreen: React.FC = () => {
  const { roleLookingFor, setRoleLookingFor, userProfile, setCurrentStep, setCurrentTab } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    setCurrentStep('otp_login');
  };

  const handleBack = () => {
    setCurrentStep('state_select');
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#F97316" />
        <Text style={styles.loadingTitle}>Opening Post a Job...</Text>
        <Text style={styles.loadingSubtitle}>Setting up recruiter workspace</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Bar with Back Arrow */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={handleBack} style={styles.backBtn} activeOpacity={0.7}>
          <ArrowLeft size={24} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>How would you like to login?</Text>
        <Text style={{ fontSize: 14, color: '#64748B', marginBottom: 24, fontWeight: '500' }}>
          Select the option that best describes you.
        </Text>

        {/* 2 Selectable Cards */}
        <View style={styles.cardsContainer}>
          {/* Card 1: I'm a Job Seeker */}
          <TouchableOpacity
            style={[styles.roleCard, roleLookingFor === 'job' ? styles.selectedCard : null]}
            onPress={() => setRoleLookingFor('job')}
            activeOpacity={0.85}
          >
            <View style={styles.cardLeft}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#FED7AA' }}>
                <Briefcase size={24} color="#F97316" />
              </View>
              <View>
                <Text style={styles.roleTitle}>I'm a Job Seeker</Text>
                <Text style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>Login to find jobs near you</Text>
              </View>
            </View>
            <View style={styles.radioOuter}>
              {roleLookingFor === 'job' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          {/* Card 2: I'm an Employer */}
          <TouchableOpacity
            style={[styles.roleCard, roleLookingFor === 'hire' ? styles.selectedCard : null]}
            onPress={() => setRoleLookingFor('hire')}
            activeOpacity={0.85}
          >
            <View style={styles.cardLeft}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#FED7AA' }}>
                <Building2 size={24} color="#F97316" />
              </View>
              <View>
                <Text style={styles.roleTitle}>I'm an Employer</Text>
                <Text style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>Login to manage your job listings</Text>
              </View>
            </View>
            <View style={styles.radioOuter}>
              {roleLookingFor === 'hire' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Next Button */}
      <View style={styles.bottomArea}>
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextBtnText}>Next →</Text>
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
    padding: 20,
    paddingTop: 16,
  },
  topBar: {
    paddingVertical: 10,
  },
  backBtn: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingTop: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 30,
    marginBottom: 36,
  },
  cardsContainer: {
    gap: 16,
    width: '100%',
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  selectedCard: {
    borderColor: '#F97316', // Cyan-Blue border from image 5
    backgroundColor: '#FFF7ED', // Light blue tint
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  avatarImg: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    flexShrink: 1,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#0F172A',
  },
  bottomArea: {
    paddingBottom: 16,
  },
  nextBtn: {
    width: '100%',
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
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

