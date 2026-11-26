import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { Search, CheckCheck, Heart, User, Menu } from 'lucide-react';
import { MainTab } from '../types';

export const BottomNavBar: React.FC = () => {
  const { currentTab, setCurrentTab } = useApp();

  const tabs: { id: MainTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'jobs',
      label: 'Jobs',
      icon: <Search size={20} color={currentTab === 'jobs' ? '#0F172A' : '#94A3B8'} strokeWidth={currentTab === 'jobs' ? 2.5 : 2} />,
    },
    {
      id: 'applies',
      label: 'Applies',
      icon: <CheckCheck size={20} color={currentTab === 'applies' ? '#0F172A' : '#94A3B8'} strokeWidth={currentTab === 'applies' ? 2.5 : 2} />,
    },
    {
      id: 'saved',
      label: 'Saved',
      icon: <Heart size={20} color={currentTab === 'saved' ? '#0F172A' : '#94A3B8'} strokeWidth={currentTab === 'saved' ? 2.5 : 2} />,
    },
    {
      id: 'profile',
      label: 'My Profile',
      icon: <User size={20} color={currentTab === 'profile' ? '#0F172A' : '#94A3B8'} strokeWidth={currentTab === 'profile' ? 2.5 : 2} />,
    },
    {
      id: 'menu',
      label: 'Menu',
      icon: <Menu size={20} color={currentTab === 'menu' ? '#0F172A' : '#94A3B8'} strokeWidth={currentTab === 'menu' ? 2.5 : 2} />,
    },
  ];

  return (
    <View style={styles.navBar}>
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabItem}
            onPress={() => setCurrentTab(tab.id)}
            activeOpacity={0.7}
          >
            {/* Top Indicator bar for active tab (as seen in Image 9 on Menu) */}
            {isActive && <View style={styles.topIndicator} />}
            <View style={{ marginTop: isActive ? 2 : 4 }}>{tab.icon}</View>
            <Text style={[styles.tabLabel, isActive ? styles.activeTabLabel : null]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    height: 62,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 2,
    zIndex: 100,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    position: 'relative',
  },
  topIndicator: {
    position: 'absolute',
    top: 0,
    width: 28,
    height: 2.5,
    backgroundColor: '#0F172A',
    borderRadius: 2,
  },
  tabLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
    marginTop: 3,
  },
  activeTabLabel: {
    color: '#0F172A',
    fontWeight: '700',
  },
});

