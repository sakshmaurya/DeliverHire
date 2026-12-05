import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Share } from 'react-native';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Logo } from '../components/Logo';
import {
  User,
  Building,
  MapPin,
  FilePlus,
  Share2,
  LogOut,
  Edit2
} from 'lucide-react';

export const MenuScreen: React.FC = () => {
  const { userProfile, setCurrentTab, setCurrentStep } = useApp();

  const handleShareApp = () => {
    const text = 'Find verified delivery jobs in your city with direct fleet HR calling on DeliverHire App: https://deliverhire.com/download';
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    Linking.openURL(waUrl).catch(() => window.open(waUrl, '_blank'));
  };

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <TouchableOpacity
          style={styles.userCard}
          onPress={() => setCurrentStep('onboarding_profile')}
          activeOpacity={0.8}
        >
          <View style={styles.avatarBox}>
            <User size={30} color="#94A3B8" />
            <View style={styles.avatarEditBadge}>
              <Edit2 size={9} color="#F97316" />
            </View>
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.userName}>
              {userProfile.name || (userProfile.phone ? `+91 ${userProfile.phone}` : 'Complete Profile')}
            </Text>
            <Text style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
              {userProfile.name ? (userProfile.phone ? `+91 ${userProfile.phone}` : 'Verified User') : 'Tap to add your details'}
            </Text>
          </View>
          <View style={styles.editBtn}>
            <Edit2 size={14} color="#F97316" />
            <Text style={styles.editText}>Edit</Text>
          </View>
        </TouchableOpacity>

        {/* Menu Items List (Matching Image 9) */}
        <View style={styles.menuList}>
          {/* 1. My Profile */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setCurrentTab('profile')}
            activeOpacity={0.7}
          >
            <User size={20} color="#475569" />
            <Text style={styles.menuText}>My Profile</Text>
          </TouchableOpacity>

          {/* 2. GOVERNMENT JOBS [Upcoming] */}
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <Building size={20} color="#475569" />
            <Text style={styles.menuText}>GOVERNMENT JOBS</Text>
            <View style={styles.upcomingBadge}>
              <Text style={styles.upcomingText}>Upcoming</Text>
            </View>
          </TouchableOpacity>

          {/* 3. Change Location */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setCurrentStep('select_locality')}
            activeOpacity={0.7}
          >
            <MapPin size={20} color="#475569" />
            <Text style={styles.menuText}>Change Location</Text>
          </TouchableOpacity>

          {/* 4. Hire Candidates */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setCurrentStep('recruiter_dashboard')}
            activeOpacity={0.7}
          >
            <FilePlus size={20} color="#475569" />
            <Text style={styles.menuText}>Hire Candidates</Text>
          </TouchableOpacity>

          {/* 5. Share the app */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleShareApp}
            activeOpacity={0.7}
          >
            <Share2 size={20} color="#475569" />
            <Text style={styles.menuText}>Share the app</Text>
          </TouchableOpacity>

          {/* 6. Logout */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              try {
                window.localStorage?.removeItem('deliverhire_user_profile');
                window.localStorage?.removeItem('deliverhire_auth_token');
                window.localStorage?.removeItem('deliverhire_role');
              } catch {}
              setCurrentStep('role_select');
            }}
            activeOpacity={0.7}
          >
            <LogOut size={20} color="#475569" />
            <Text style={styles.menuText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Branding */}
        <View style={[styles.bottomBranding, { gap: 10, paddingVertical: 18 }]}>
          <Logo size="md" subtitle={true} />
          <Text style={[styles.madeWithLove, { marginTop: 6 }]}>India's Verified Delivery Hiring Platform 🛵</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingBottom: 90,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  avatarBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  userName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    flex: 1,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 6,
  },
  editText: {
    fontSize: 14,
    color: '#F97316',
    fontWeight: '700',
  },
  menuList: {
    paddingVertical: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 22,
    gap: 18,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  upcomingBadge: {
    backgroundColor: '#FEF08A', // Yellow badge from Image 9
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginLeft: 8,
  },
  upcomingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F172A',
  },
  bottomBranding: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingBottom: 30,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  logoCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playTriangle: {
    width: 0,
    height: 0,
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderLeftWidth: 7,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#FFFFFF',
    marginLeft: 2,
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
  },
  madeWithLove: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
});

