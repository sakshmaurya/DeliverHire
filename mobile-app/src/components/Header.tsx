import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { FilePlus, Bell } from 'lucide-react';
import { Logo } from './Logo';

export const Header: React.FC<{ onPostPress?: () => void }> = ({ onPostPress }) => {
  const { setCurrentStep } = useApp();

  return (
    <View style={styles.header}>
      {/* Left: DeliverHire Unified Brand Logo */}
      <TouchableOpacity
        onPress={() => setCurrentStep('main')}
        activeOpacity={0.8}
      >
        <Logo size="md" subtitle={true} />
      </TouchableOpacity>

      {/* Right: Choose role/Post Job (+) and Bell Notification icons */}
      <View style={styles.rightIcons}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={onPostPress || (() => setCurrentStep('role_select'))}
          activeOpacity={0.7}
        >
          <FilePlus size={22} color="#1E293B" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setCurrentStep('notifications')}
          activeOpacity={0.7}
        >
          <Bell size={22} color="#1E293B" />
          <View style={styles.bellBadgeDot} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 56,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBtn: {
    padding: 2,
    position: 'relative',
  },
  bellBadgeDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
});

