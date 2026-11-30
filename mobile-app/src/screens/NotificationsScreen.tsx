import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle,
  Clock,
  Eye,
  Trash2,
  Sparkles,
  ChevronRight,
  BellRing
} from 'lucide-react';

interface NotificationItem {
  id: string;
  type: 'job' | 'application' | 'recruiter' | 'tip';
  title: string;
  message: string;
  time: string;
  unread: boolean;
  actionText?: string;
  actionTarget?: 'jobs' | 'applies' | 'profile' | 'recruiter_dashboard';
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    type: 'job',
    title: '🔥 New Urgent Openings in Your Area!',
    message: '15+ verified jobs posted near your locality with salary upto ₹35,000/month. HRs are directly calling today.',
    time: '10 mins ago',
    unread: true,
    actionText: 'View Jobs',
    actionTarget: 'jobs',
  },
  {
    id: 'n-2',
    type: 'recruiter',
    title: 'An HR viewed your profile',
    message: 'HR Manager from Tech Mahindra viewed your profile for "Customer Support Executive" opening.',
    time: '1 hour ago',
    unread: true,
    actionText: 'View Profile',
    actionTarget: 'profile',
  },
  {
    id: 'n-3',
    type: 'application',
    title: 'Application Delivered',
    message: 'Your application for "Telecaller / BPO" at JustDial was successfully sent to the hiring manager.',
    time: 'Yesterday',
    unread: false,
    actionText: 'Check Status',
    actionTarget: 'applies',
  },
  {
    id: 'n-4',
    type: 'job',
    title: '⭐ Recommended for you',
    message: 'Delivery Partner vacancies in New Delhi. Daily payouts and joining bonus available.',
    time: '2 days ago',
    unread: false,
    actionText: 'Explore Jobs',
    actionTarget: 'jobs',
  },
  {
    id: 'n-5',
    type: 'tip',
    title: '💡 Tip to get 3x more calls',
    message: 'Upload your updated resume and add at least 3 skills to stand out to verified recruiters.',
    time: '3 days ago',
    unread: false,
    actionText: 'Complete Profile',
    actionTarget: 'profile',
  },
];

export const NotificationsScreen: React.FC = () => {
  const { setCurrentStep, setCurrentTab } = useApp();
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  useEffect(() => {
    api.getNotifications()
      .then((res) => {
        if (res?.notifications && res.notifications.length > 0) {
          setNotifications(
            res.notifications.map((n: any) => ({
              id: String(n.id),
              type: 'job',
              title: n.title,
              message: n.message,
              time: new Date(n.created_at).toLocaleDateString(),
              unread: !n.read_at,
              actionText: 'View',
              actionTarget: 'jobs',
            }))
          );
        }
      })
      .catch(() => {});
  }, []);
  const [activeFilter, setActiveFilter] = useState<'all' | 'job' | 'application' | 'recruiter'>('all');

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleNotificationClick = (item: NotificationItem) => {
    // Mark as read
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
    );

    if (item.actionTarget) {
      if (item.actionTarget === 'jobs') {
        setCurrentTab('jobs');
        setCurrentStep('main');
      } else if (item.actionTarget === 'applies') {
        setCurrentTab('applies');
        setCurrentStep('main');
      } else if (item.actionTarget === 'profile') {
        setCurrentTab('profile');
        setCurrentStep('main');
      } else if (item.actionTarget === 'recruiter_dashboard') {
        setCurrentStep('recruiter_dashboard');
      }
    }
  };

  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => setCurrentStep('main')}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <ArrowLeft size={22} color="#0F172A" />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Notifications</Text>
            {unreadCount > 0 && (
              <Text style={styles.headerSubtitle}>{unreadCount} unread alerts</Text>
            )}
          </View>
        </View>

        {notifications.length > 0 && (
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={handleMarkAllRead} activeOpacity={0.7}>
              <Text style={styles.markReadText}>Mark read</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleClearAll} style={styles.clearBtn} activeOpacity={0.7}>
              <Trash2 size={18} color="#94A3B8" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterBar}>
        <TouchableOpacity
          style={[styles.filterChip, activeFilter === 'all' ? styles.filterChipActive : null]}
          onPress={() => setActiveFilter('all')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.filterChipText,
              activeFilter === 'all' ? styles.filterChipTextActive : null,
            ]}
          >
            All ({notifications.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterChip, activeFilter === 'job' ? styles.filterChipActive : null]}
          onPress={() => setActiveFilter('job')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.filterChipText,
              activeFilter === 'job' ? styles.filterChipTextActive : null,
            ]}
          >
            Jobs
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterChip,
            activeFilter === 'application' ? styles.filterChipActive : null,
          ]}
          onPress={() => setActiveFilter('application')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.filterChipText,
              activeFilter === 'application' ? styles.filterChipTextActive : null,
            ]}
          >
            Applies
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterChip,
            activeFilter === 'recruiter' ? styles.filterChipActive : null,
          ]}
          onPress={() => setActiveFilter('recruiter')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.filterChipText,
              activeFilter === 'recruiter' ? styles.filterChipTextActive : null,
            ]}
          >
            HR Views
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notification List */}
      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {filteredNotifications.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconCircle}>
              <BellRing size={36} color="#94A3B8" />
            </View>
            <Text style={styles.emptyTitle}>No notifications yet</Text>
            <Text style={styles.emptyDesc}>
              We will notify you as soon as new jobs matching your profile are posted or an HR calls you.
            </Text>
            <TouchableOpacity
              style={styles.exploreJobsBtn}
              onPress={() => {
                setCurrentTab('jobs');
                setCurrentStep('main');
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.exploreJobsBtnText}>Explore Jobs Now</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredNotifications.map((item) => {
            const isUnread = item.unread;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.notificationCard, isUnread ? styles.unreadCard : null]}
                onPress={() => handleNotificationClick(item)}
                activeOpacity={0.85}
              >
                {/* Left Type Icon */}
                <View
                  style={[
                    styles.iconCircle,
                    item.type === 'job' && styles.iconJob,
                    item.type === 'recruiter' && styles.iconRecruiter,
                    item.type === 'application' && styles.iconApp,
                    item.type === 'tip' && styles.iconTip,
                  ]}
                >
                  {item.type === 'job' && <Briefcase size={18} color="#0F172A" />}
                  {item.type === 'recruiter' && <Eye size={18} color="#F97316" />}
                  {item.type === 'application' && <CheckCircle size={18} color="#16A34A" />}
                  {item.type === 'tip' && <Sparkles size={18} color="#F97316" />}
                </View>

                {/* Center Content */}
                <View style={styles.cardContent}>
                  <View style={styles.cardHeaderRow}>
                    <Text
                      style={[styles.cardTitle, isUnread ? styles.cardTitleBold : null]}
                      numberOfLines={1}
                    >
                      {item.title}
                    </Text>
                    {isUnread && <View style={styles.unreadDot} />}
                  </View>

                  <Text style={styles.cardMessage}>{item.message}</Text>

                  <View style={styles.cardFooter}>
                    <View style={styles.timeRow}>
                      <Clock size={12} color="#94A3B8" />
                      <Text style={styles.timeText}>{item.time}</Text>
                    </View>

                    {item.actionText && (
                      <View style={styles.actionRow}>
                        <Text style={styles.actionText}>{item.actionText}</Text>
                        <ChevronRight size={14} color="#F97316" />
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#F97316',
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  markReadText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F97316',
  },
  clearBtn: {
    padding: 4,
  },

  // Filter Bar
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
  },
  filterChipActive: {
    backgroundColor: '#F97316',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  filterChipTextActive: {
    color: '#0F172A',
  },

  // List
  listContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 12,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  unreadCard: {
    borderColor: '#FED7AA',
    backgroundColor: '#FFF7ED',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconJob: {
    backgroundColor: '#FEF08A',
  },
  iconRecruiter: {
    backgroundColor: '#FFEDD5',
  },
  iconApp: {
    backgroundColor: '#DCFCE7',
  },
  iconTip: {
    backgroundColor: '#FEF9C3',
  },
  cardContent: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
  },
  cardTitleBold: {
    color: '#0F172A',
    fontWeight: '800',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F97316',
    marginLeft: 6,
  },
  cardMessage: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F97316',
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  emptyDesc: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  exploreJobsBtn: {
    backgroundColor: '#F97316',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  exploreJobsBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
});

