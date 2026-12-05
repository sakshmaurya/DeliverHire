import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal
} from 'react-native';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import {
  Search,
  ChevronDown,
  ChevronRight,
  Share2,
  Building2,
  MapPin,
  MessageCircle,
  Phone,
  X,
  Check,
  Bike,
  Sparkles,
  Heart
} from 'lucide-react';

const FILTER_TABS = [
  'Job Category',
  'Job Type',
  'Salary Range',
  'Education',
  'Work Experience',
  'Freshness',
  'Location',
] as const;

type FilterTabKey = typeof FILTER_TABS[number];

const FILTER_DATA: Record<FilterTabKey, { isRadio?: boolean; options: string[] }> = {
  'Job Category': {
    isRadio: false,
    options: [
      'Delivery Associate (E-Commerce)',
      'Food Delivery Partner',
      'Instant Grocery Delivery',
      'Courier & Parcel Executive',
      'Warehouse & Dispatch Staff',
      'Van & Commercial Driver',
      'Customer Support & Telecaller',
      'Field Sales Executive',
      'Security Staff',
    ],
  },
  'Job Type': {
    isRadio: false,
    options: ['Field Job', 'Office Job', 'Work From Home', 'Industry Job'],
  },
  'Salary Range': {
    isRadio: false,
    options: [
      'upto ₹10000',
      '₹10001 - ₹20000',
      '₹20001 - ₹30000',
      '₹30001 - ₹50000',
      '₹50000+',
    ],
  },
  'Education': {
    isRadio: false,
    options: [
      'Below 10th',
      '10th',
      '12th',
      'Diploma/ITI',
      'Graduate',
      'Post Graduate',
    ],
  },
  'Work Experience': {
    isRadio: true,
    options: [
      'Less than 1 year',
      '1-3 Years',
      '3-5 Years',
      '5-10 Years',
      '10+ Years',
      'Any Experience',
    ],
  },
  'Freshness': {
    isRadio: true,
    options: ['Last 4 days', 'Last 7 days', 'Last 14 days', 'Last 30 days'],
  },
  'Location': {
    isRadio: false,
    options: [
      'Gautam Buddha Nagar',
      'New Delhi',
      'Gurugram',
      'Noida',
      'Faridabad',
      'Ghaziabad',
    ],
  },
};

export const JobsFeedScreen: React.FC = () => {
  const {
    jobs,
    locality,
    callHr,
    chatWhatsapp,
    setSelectedJob,
    setCurrentStep,
    searchQuery,
    setSearchQuery,
    toggleSaveJob,
    savedJobIds,
    appliedJobIds,
    isLoadingJobs,
  } = useApp();
  const [candStats, setCandStats] = useState<any>(null);

  useEffect(() => {
    api.getCandidateDashboard()
      .then((res) => {
        if (res?.stats) setCandStats(res.stats);
      })
      .catch(() => { });
  }, []);

  // Filter Modal State
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeLeftTab, setActiveLeftTab] = useState<FilterTabKey>('Job Category');

  // Selected filters store
  const [selectedFilters, setSelectedFilters] = useState<Record<FilterTabKey, string[]>>({
    'Job Category': [],
    'Job Type': [],
    'Salary Range': [],
    'Education': [],
    'Work Experience': [],
    'Freshness': [],
    'Location': [],
  });

  const openFilterWithTab = (tab: FilterTabKey) => {
    setActiveLeftTab(tab);
    setIsFilterModalOpen(true);
  };

  const handleToggleOption = (tab: FilterTabKey, option: string) => {
    const config = FILTER_DATA[tab];
    const currentList = selectedFilters[tab] || [];

    if (config.isRadio) {
      // Single choice radio
      setSelectedFilters((prev) => ({
        ...prev,
        [tab]: [option],
      }));
    } else {
      // Multi-choice checkbox
      if (currentList.includes(option)) {
        setSelectedFilters((prev) => ({
          ...prev,
          [tab]: currentList.filter((item) => item !== option),
        }));
      } else {
        setSelectedFilters((prev) => ({
          ...prev,
          [tab]: [...currentList, option],
        }));
      }
    }
  };

  const handleClearFilters = () => {
    setSelectedFilters({
      'Job Category': [],
      'Job Type': [],
      'Salary Range': [],
      'Education': [],
      'Work Experience': [],
      'Freshness': [],
      'Location': [],
    });
    setIsFilterModalOpen(false);
  };

  const handleSubmitFilters = () => {
    setIsFilterModalOpen(false);
  };

  // Filter jobs based on selected filters
  const filteredJobs = jobs.filter((job) => {
    // Categories filter
    const catFilters = selectedFilters['Job Category'];
    if (catFilters.length > 0) {
      const matchCat = catFilters.some(
        (cf) =>
          job.category.toLowerCase().includes(cf.toLowerCase()) ||
          job.title.toLowerCase().includes(cf.toLowerCase())
      );
      if (!matchCat) return false;
    }

    // Job Type filter
    const typeFilters = selectedFilters['Job Type'];
    if (typeFilters.length > 0) {
      const matchType = typeFilters.some((tf) =>
        job.jobType.toLowerCase().includes(tf.toLowerCase())
      );
      if (!matchType) return false;
    }

    return true;
  });

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Candidate Overview Banner (Naukri-style) */}
        <View style={{ backgroundColor: '#0F172A', borderRadius: 16, padding: 14, marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '800' }}>
              Hi, Job Seeker 👋
            </Text>
            <Text style={{ color: '#F97316', fontSize: 12, fontWeight: '800' }}>
              Profile: {candStats?.profile_completion ?? 80}%
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            {[
              { label: 'Applied', val: Math.max(candStats?.applied_jobs ?? 0, appliedJobIds.length) },
              { label: 'Shortlisted', val: candStats?.shortlisted ?? 0 },
              { label: 'Saved', val: Math.max(candStats?.saved_jobs ?? 0, savedJobIds.length) },
            ].map((item) => (
              <View key={item.label} style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: 8, alignItems: 'center' }}>
                <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '900' }}>{item.val}</Text>
                <Text style={{ color: '#CBD5E1', fontSize: 11, fontWeight: '600' }}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>
        {/* Real-time Job Search Bar */}
        <View style={styles.searchBarWrapper}>
          <Search size={18} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search delivery jobs, hubs, companies..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <X size={16} color="#64748B" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Horizontal Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
          style={styles.filterScroll}
        >
          {FILTER_TABS.map((tab) => {
            const count = selectedFilters[tab]?.length || 0;
            const isApplied = count > 0;

            return (
              <TouchableOpacity
                key={tab}
                style={[styles.filterPill, isApplied ? styles.filterPillActive : null]}
                onPress={() => openFilterWithTab(tab)}
                activeOpacity={0.7}
              >
                <Text
                  style={[styles.filterText, isApplied ? styles.filterTextActive : null]}
                  numberOfLines={1}
                >
                  {isApplied ? `${tab} (${count})` : tab}
                </Text>
                <ChevronDown size={14} color={isApplied ? '#EA580C' : '#64748B'} />
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Locality Bar matching Image 6 & Image 8 - Opens Select Locality Screen! */}
        <TouchableOpacity
          style={styles.localityBar}
          onPress={() => setCurrentStep('select_locality')}
          activeOpacity={0.8}
        >
          <Text style={styles.localityText} numberOfLines={1}>
            Jobs near <Text style={styles.localityHighlight}>{locality || 'A-Block Ashok Nagar, New Delhi'}</Text>
          </Text>
          <ChevronRight size={18} color="#F97316" />
        </TouchableOpacity>

        {/* Job Cards matching Image 6 */}
        <View style={styles.jobsList}>
          {filteredJobs.map((job) => (
            <TouchableOpacity
              key={job.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => setSelectedJob(job)}
            >
              {/* Card Header */}
              <View style={styles.cardTop}>
                <View style={styles.thumbBox}>
                  <Text style={{ fontSize: 22 }}>{job.thumbnail}</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <View style={styles.titleRow}>
                    <Text style={styles.jobTitle} numberOfLines={1}>{job.title}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        style={styles.shareBtn}
                        onPress={(e: any) => {
                          e.stopPropagation();
                          toggleSaveJob(job.id);
                        }}
                      >
                        <Heart
                          size={18}
                          color={savedJobIds.includes(job.id) ? '#EF4444' : '#64748B'}
                          fill={savedJobIds.includes(job.id) ? '#EF4444' : 'none'}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        style={styles.shareBtn}
                        onPress={(e: any) => {
                          e.stopPropagation();
                          const text = `*${job.title}* at ${job.company}\nSalary: ${job.salary}\nDeliverHire App: https://deliverhire.com/jobs/${job.id}`;
                          window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                        }}
                      >
                        <Share2 size={18} color="#64748B" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Text style={styles.salaryText}>{job.salary}</Text>
                </View>
              </View>

              {/* Company Name */}
              <View style={styles.infoRow}>
                <Building2 size={14} color="#64748B" />
                <Text style={styles.infoText} numberOfLines={1}>{job.company}</Text>
              </View>

              {/* Location */}
              <View style={styles.infoRow}>
                <MapPin size={14} color="#64748B" />
                <Text style={styles.infoText} numberOfLines={1}>{job.location}</Text>
              </View>

              {/* Vacancy Badge */}
              <View style={styles.vacancyBadge}>
                <Text style={styles.vacancyText}>{job.vacancies} Vacancy</Text>
              </View>

              {/* Action Buttons Row */}
              <View style={styles.btnRow}>
                {/* 💬 Chat (WhatsApp) */}
                <TouchableOpacity
                  style={styles.chatBtn}
                  onPress={(e: any) => {
                    e.stopPropagation();
                    chatWhatsapp(job);
                  }}
                  activeOpacity={0.8}
                >
                  <MessageCircle size={16} color="#16A34A" />
                  <Text style={styles.chatBtnText}>Chat</Text>
                </TouchableOpacity>

                {/* 📞 Call HR (Yellow Button from Image 6) */}
                <TouchableOpacity
                  style={styles.callHrBtn}
                  onPress={(e: any) => {
                    e.stopPropagation();
                    callHr(job);
                  }}
                  activeOpacity={0.85}
                >
                  <Phone size={16} color="#0F172A" />
                  <Text style={styles.callHrBtnText}>Call HR</Text>
                </TouchableOpacity>

                {/* View Details Button */}
                <TouchableOpacity
                  style={styles.detailsBtn}
                  onPress={() => setSelectedJob(job)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.detailsBtnText}>Details</Text>
                  <ChevronRight size={14} color="#EA580C" strokeWidth={2.5} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* 2-COLUMN SPLIT FILTER MODAL (Matching Images 1, 2, 3, 4, 5, 6, 7) */}
      <Modal visible={isFilterModalOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.filterModalCard}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View style={{ width: 24 }} />
              <Text style={styles.modalTitle}>Filter</Text>
              <TouchableOpacity onPress={() => setIsFilterModalOpen(false)} style={styles.closeBtn}>
                <X size={22} color="#0F172A" strokeWidth={2.5} />
              </TouchableOpacity>
            </View>

            {/* Two-Column Split Body */}
            <View style={styles.filterBody}>
              {/* Left Column: Filter Categories (Scrollable to prevent cut-off on small screens) */}
              <ScrollView style={styles.leftColumn} showsVerticalScrollIndicator={false}>
                {FILTER_TABS.map((tab) => {
                  const isActive = activeLeftTab === tab;
                  const count = selectedFilters[tab]?.length || 0;
                  return (
                    <TouchableOpacity
                      key={tab}
                      style={[styles.leftTabItem, isActive ? styles.leftTabItemActive : null]}
                      onPress={() => setActiveLeftTab(tab)}
                      activeOpacity={0.7}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        <Text
                          style={[
                            styles.leftTabText,
                            isActive ? styles.leftTabTextActive : null,
                          ]}
                          numberOfLines={2}
                        >
                          {tab}
                        </Text>
                        {count > 0 && (
                          <View style={styles.filterBadge}>
                            <Text style={styles.filterBadgeText}>{count}</Text>
                          </View>
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* Right Column: Filter Options */}
              <ScrollView style={styles.rightColumn} showsVerticalScrollIndicator={false}>
                {FILTER_DATA[activeLeftTab]?.options.map((option) => {
                  const isRadio = FILTER_DATA[activeLeftTab]?.isRadio;
                  const isChecked = selectedFilters[activeLeftTab]?.includes(option);

                  return (
                    <TouchableOpacity
                      key={option}
                      style={styles.rightOptionRow}
                      onPress={() => handleToggleOption(activeLeftTab, option)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.rightOptionText}>{option}</Text>

                      {isRadio ? (
                        // Radio Button
                        <View style={[styles.radioOuter, isChecked ? styles.radioOuterChecked : null]}>
                          {isChecked && <View style={styles.radioInner} />}
                        </View>
                      ) : (
                        // Checkbox
                        <View style={[styles.checkboxBox, isChecked ? styles.checkboxBoxChecked : null]}>
                          {isChecked && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Bottom Actions Fixed Bar (Matching Screenshots) */}
            <View style={styles.modalBottomActions}>
              <TouchableOpacity
                style={styles.clearFilterBtn}
                onPress={handleClearFilters}
                activeOpacity={0.8}
              >
                <Text style={styles.clearFilterText}>Clear filter</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.submitFilterBtn}
                onPress={handleSubmitFilters}
                activeOpacity={0.85}
              >
                <Text style={styles.submitFilterText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 50,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 6,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
    paddingVertical: 8,
  },
  filterScroll: {
    flexGrow: 0,
    marginVertical: 4,
  },
  filterScrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    marginRight: 8,
    minHeight: 36,
  },
  filterPillActive: {
    borderColor: '#F97316',
    backgroundColor: '#FFF7ED',
  },
  filterText: {
    fontSize: 12.5,
    color: '#334155',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#EA580C',
    fontWeight: '800',
  },
  localityBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 8,
  },
  localityText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '500',
    flex: 1,
  },
  localityHighlight: {
    color: '#F97316',
    fontWeight: '700',
  },
  jobsList: {
    borderTopWidth: 8,
    borderTopColor: '#F8FAFC',
  },
  card: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 8,
    borderBottomColor: '#F8FAFC',
    backgroundColor: '#FFFFFF',
  },
  cardTop: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
  },
  thumbBox: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    flex: 1,
  },
  shareBtn: {
    padding: 2,
    marginLeft: 8,
  },
  salaryText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '600',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  infoText: {
    fontSize: 12,
    color: '#475569',
    flex: 1,
  },
  vacancyBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F5F9',
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 10,
    marginBottom: 14,
  },
  vacancyText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  chatBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 9,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    minHeight: 40,
  },
  chatBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  callHrBtn: {
    flex: 1.15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 9,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    minHeight: 40,
  },
  callHrBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#FED7AA',
    backgroundColor: '#FFF7ED',
    minHeight: 40,
  },
  detailsBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#EA580C',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '100%',
  },
  filterModalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '82%',
    maxHeight: 700,
    width: '100%',
    maxWidth: 440,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  closeBtn: {
    padding: 6,
    borderRadius: 8,
  },
  filterBody: {
    flex: 1,
    flexDirection: 'row',
  },
  leftColumn: {
    width: '40%',
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  leftTabItem: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
    minHeight: 52,
    justifyContent: 'center',
  },
  leftTabItemActive: {
    backgroundColor: '#FFFFFF',
    borderLeftColor: '#F97316',
  },
  leftTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    lineHeight: 18,
    flex: 1,
  },
  leftTabTextActive: {
    color: '#EA580C',
    fontWeight: '800',
  },
  filterBadge: {
    backgroundColor: '#F97316',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    marginLeft: 4,
  },
  filterBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  rightColumn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  rightOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  rightOptionText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
    lineHeight: 19,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.8,
    borderColor: '#94A3B8',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    borderColor: '#F97316',
    backgroundColor: '#F97316',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.8,
    borderColor: '#94A3B8',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterChecked: {
    borderColor: '#F97316',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F97316',
  },
  modalBottomActions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  clearFilterBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  clearFilterText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#64748B',
  },
  submitFilterBtn: {
    flex: 1.6,
    backgroundColor: '#F97316',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#EA580C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  submitFilterText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
