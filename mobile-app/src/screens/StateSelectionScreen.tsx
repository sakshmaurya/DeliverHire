import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { STATES_LIST } from '../data/mockJobs';
import { ShieldCheck } from 'lucide-react';

export const StateSelectionScreen: React.FC = () => {
  const { setSelectedState, setLocality, updateUserProfile, setCurrentStep } = useApp();

  const handleSelectState = (stateName: string) => {
    setSelectedState(stateName);
    setLocality(stateName);
    updateUserProfile({ state: stateName, locality: stateName });
    setCurrentStep('role_select');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Text */}
        <View style={styles.headerBox}>
          <Text style={styles.title}>Select your state</Text>
          <Text style={styles.subtitle}>You will see jobs from your state</Text>
        </View>

        {/* 3-Column State Cards Grid */}
        <View style={styles.grid}>
          {STATES_LIST.map((st) => (
            <TouchableOpacity
              key={st.id}
              style={styles.stateCard}
              onPress={() => handleSelectState(st.name)}
              activeOpacity={0.7}
            >
              <View style={styles.iconContainer}>
                <Image
                  source={{ uri: st.iconImage }}
                  style={styles.monumentImg}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.stateName}>{st.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Trust Badge */}
      <View style={styles.bottomBadge}>
        <ShieldCheck size={20} color="#16A34A" />
        <Text style={styles.bottomText}>Trusted by 4 Cr+ Indians</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingTop: 40,
    alignItems: 'center',
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 36,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '100%',
    rowGap: 24,
    columnGap: 8,
  },
  stateCard: {
    width: '29%',
    minWidth: 84,
    alignItems: 'center',
  },
  iconContainer: {
    width: 72,
    height: 72,
    maxWidth: '100%',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#EA580C', // Royal Blue outline matching image 3
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  monumentImg: {
    width: 62,
    height: 62,
  },
  stateName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
  },
  bottomBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 16,
  },
  bottomText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
});

