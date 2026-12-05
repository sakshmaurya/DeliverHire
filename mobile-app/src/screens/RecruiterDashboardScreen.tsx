import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Linking
} from 'react-native';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/Logo';
import { HelpSupportModal } from './HelpSupportModal';
import {
  ArrowLeft,
  Menu,
  X,
  User,
  CreditCard,
  FilePlus,
  Briefcase,
  LogOut,
  Check,
  ChevronRight,
  Info,
  Phone,
  HelpCircle,
  Plus
} from 'lucide-react';

interface PlanItem {
  id: string;
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  buttonLabel: string;
  isPopular?: boolean;
  features: { text: string; included: boolean }[];
}

const PRICING_BY_POSTINGS: Record<number, PlanItem[]> = {
  1: [
    {
      id: 'basic-1',
      name: 'Basic',
      price: '₹1,899',
      originalPrice: '₹2,299',
      discount: '17% off',
      buttonLabel: 'Buy Basic plan',
      features: [
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 1', included: true },
        { text: 'Job Featured on Top', included: false },
        { text: 'Screened Leads', included: false },
        { text: 'Database Access', included: false },
        { text: 'WhatsApp Boosting Alerts', included: false },
        { text: 'AI Profile Recommendation', included: false },
        { text: 'Partner App Applies (Sahi Jobs)', included: false },
      ],
    },
    {
      id: 'silver-1',
      name: 'Silver',
      price: '₹2,299',
      originalPrice: '₹2,999',
      discount: '23% off',
      buttonLabel: 'Buy Silver plan',
      isPopular: true,
      features: [
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 2', included: true },
        { text: 'Job Featured on Top', included: true },
        { text: 'Screened Leads - 25', included: true },
        { text: 'Database Access - 50 Profiles', included: true },
        { text: 'WhatsApp Boosting Alerts', included: false },
        { text: 'AI Profile Recommendation', included: false },
        { text: 'Partner App Applies (Sahi Jobs)', included: false },
      ],
    },
    {
      id: 'gold-1',
      name: 'Gold',
      price: '₹2,799',
      originalPrice: '₹3,999',
      discount: '30% off',
      buttonLabel: 'Buy Gold plan',
      features: [
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 4', included: true },
        { text: 'Job Featured on Top', included: true },
        { text: 'Screened Leads - 50', included: true },
        { text: 'Database Access - 100 Profiles', included: true },
        { text: 'WhatsApp Boosting Alerts - 1 Alert', included: true },
        { text: 'AI Profile Recommendation', included: true },
        { text: 'Partner App Applies (Sahi Jobs)', included: true },
      ],
    },
  ],
  2: [
    {
      id: 'basic-2',
      name: 'Basic (2 Jobs)',
      price: '₹2,804',
      originalPrice: '₹4,598',
      discount: '39% off',
      buttonLabel: 'Buy Basic plan',
      features: [
        { text: '2 Active Job Posts', included: true },
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 2', included: true },
        { text: 'Job Featured on Top', included: false },
        { text: 'Screened Leads', included: false },
        { text: 'Database Access', included: false },
        { text: 'WhatsApp Boosting Alerts', included: false },
        { text: 'Partner App Applies (Sahi Jobs)', included: false },
      ],
    },
    {
      id: 'silver-2',
      name: 'Silver (2 Jobs)',
      price: '₹3,598',
      originalPrice: '₹5,998',
      discount: '40% off',
      buttonLabel: 'Buy Silver plan',
      isPopular: true,
      features: [
        { text: '2 Active Job Posts', included: true },
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 4', included: true },
        { text: 'Job Featured on Top', included: true },
        { text: 'Screened Leads - 50', included: true },
        { text: 'Database Access - 100 Profiles', included: true },
        { text: 'WhatsApp Boosting Alerts', included: false },
        { text: 'Partner App Applies (Sahi Jobs)', included: false },
      ],
    },
    {
      id: 'gold-2',
      name: 'Gold (2 Jobs)',
      price: '₹5,038',
      originalPrice: '₹7,998',
      discount: '37% off',
      buttonLabel: 'Buy Gold plan',
      features: [
        { text: '2 Active Job Posts', included: true },
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 8', included: true },
        { text: 'Job Featured on Top', included: true },
        { text: 'Screened Leads - 100', included: true },
        { text: 'Database Access - 200 Profiles', included: true },
        { text: 'WhatsApp Boosting Alerts - 2 Alerts', included: true },
        { text: 'Partner App Applies (Sahi Jobs)', included: true },
      ],
    },
  ],
  3: [
    {
      id: 'basic-3',
      name: 'Basic (3 Jobs)',
      price: '₹3,586',
      originalPrice: '₹6,897',
      discount: '48% off',
      buttonLabel: 'Buy Basic plan',
      features: [
        { text: '3 Active Job Posts', included: true },
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 3', included: true },
        { text: 'Job Featured on Top', included: false },
        { text: 'Screened Leads', included: false },
        { text: 'Database Access', included: false },
        { text: 'WhatsApp Boosting Alerts', included: false },
        { text: 'Partner App Applies (Sahi Jobs)', included: false },
      ],
    },
    {
      id: 'silver-3',
      name: 'Silver (3 Jobs)',
      price: '₹4,498',
      originalPrice: '₹8,997',
      discount: '50% off',
      buttonLabel: 'Buy Silver plan',
      isPopular: true,
      features: [
        { text: '3 Active Job Posts', included: true },
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 6', included: true },
        { text: 'Job Featured on Top', included: true },
        { text: 'Screened Leads - 75', included: true },
        { text: 'Database Access - 150 Profiles', included: true },
        { text: 'WhatsApp Boosting Alerts', included: false },
        { text: 'Partner App Applies (Sahi Jobs)', included: false },
      ],
    },
    {
      id: 'gold-3',
      name: 'Gold (3 Jobs)',
      price: '₹6,838',
      originalPrice: '₹11,997',
      discount: '43% off',
      buttonLabel: 'Buy Gold plan',
      features: [
        { text: '3 Active Job Posts', included: true },
        { text: 'Unlimited Job Applications', included: true },
        { text: '30 Day Job Validity', included: true },
        { text: 'Notifications to Job Seekers - 12', included: true },
        { text: 'Job Featured on Top', included: true },
        { text: 'Screened Leads - 150', included: true },
        { text: 'Database Access - 300 Profiles', included: true },
        { text: 'WhatsApp Boosting Alerts - 3 Alerts', included: true },
        { text: 'Partner App Applies (Sahi Jobs)', included: true },
      ],
    },
  ],
};

export const RecruiterDashboardScreen: React.FC = () => {
  const { userProfile, jobs, setCurrentStep, setCurrentTab, resetOnboarding, setRoleLookingFor } = useApp();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showPlanInfoModal, setShowPlanInfoModal] = useState(false);
  const [selectedPostCount, setSelectedPostCount] = useState<number>(1);
  const [activePlanIndex, setActivePlanIndex] = useState<number>(0);
  const [swipeStartX, setSwipeStartX] = useState<number | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [checkoutPlan, setCheckoutPlan] = useState<PlanItem | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [reachScope, setReachScope] = useState<'district' | 'state'>('district');
  const [jobFilterTab, setJobFilterTab] = useState<'all' | 'active' | 'expired'>('all');
  const [activePlan, setActivePlan] = useState<string | null>(null);

  // Filter employer posted jobs
  const employerJobs = jobs.filter(
    (j) => j.company === 'Direct Employer' || j.id.startsWith('job-')
  );

  const handleBuyPlan = (plan: PlanItem) => {
    setCheckoutPlan(plan);
  };

  const handleConfirmPayment = () => {
    if (!checkoutPlan) return;
    const rzpKey = (import.meta as any).env?.VITE_RAZORPAY_KEY_ID || 'rzp_test_YourKeyHere';
    const RazorpaySDK = (window as any).Razorpay;
    const numericAmount = parseInt(checkoutPlan.price.replace(/[^0-9]/g, ''), 10) || 1499;
    const totalWithGst = Math.round(numericAmount * 1.18);

    const finalize = () => {
      setActivePlan(checkoutPlan.name);
      setCheckoutPlan(null);
      alert(`🎉 Payment Successful! ${checkoutPlan.name} Plan activated.`);
    };

    if (RazorpaySDK && rzpKey !== 'rzp_test_YourKeyHere') {
      const rzp = new RazorpaySDK({
        key: rzpKey,
        amount: totalWithGst * 100,
        currency: 'INR',
        name: 'DeliverHire',
        description: `${checkoutPlan.name} Plan (Mumbai)`,
        prefill: {
          name: userProfile.name || 'DeliverHire Employer',
          contact: userProfile.phone || '',
        },
        theme: { color: '#F97316' },
        handler: () => finalize(),
      });
      rzp.open();
      return;
    }

    finalize();
  };

  const handleSupportClick = () => {
    const waUrl = 'https://wa.me/918047360560?text=Hello%20DeliverHire%20Support,%20I%20need%20help%20with%20delivery%20hiring.';
    Linking.openURL(waUrl).catch(() => window.open(waUrl, '_blank'));
  };

  return (
    <View style={styles.container}>
      {/* Top Header matching Screenshot 5 */}
      <View style={styles.topHeader}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => {
              setCurrentStep('role_select');
            }}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <ArrowLeft size={22} color="#0F172A" />
          </TouchableOpacity>

          <Logo size="sm" subtitle={true} />
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.headerPostBtn}
            onPress={() => setCurrentStep('employer_full_dashboard')}
            activeOpacity={0.85}
          >
            <Text style={styles.headerPostText}>Dashboard →</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Banner: No Active Plan (or Active Plan) */}
        <View style={styles.planBanner}>
          <Text style={styles.planBannerTitle}>
            {activePlan ? `Active Plan: ${activePlan}` : 'No Active Plan'}
          </Text>
          <Text style={styles.planBannerSub}>
            {activePlan
              ? 'Your hiring plan is active. You can post verified jobs and contact candidates!'
              : 'Choose a plan below to start posting jobs and hire the right candidates effortlessly.'}
          </Text>
        </View>

        {/* Live Job Notification Card */}
        <TouchableOpacity
          style={styles.notificationCard}
          onPress={() => setCurrentStep('post_job')}
          activeOpacity={0.8}
        >
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.notifTitle}>
              Your Job is Live! You will start receiving candidates soon
            </Text>
            <Text style={styles.notifSub}>
              Verify your profile to keep your job active and continue receiving candidates.
            </Text>
          </View>
          <ChevronRight size={20} color="#64748B" />
        </TouchableOpacity>

        {/* How many job postings do you need? */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>How many job postings do you need?</Text>

          <View style={styles.postCountRow}>
            {[1, 2, 3, 4].map((cnt) => (
              <TouchableOpacity
                key={cnt}
                style={[
                  styles.countPill,
                  selectedPostCount === cnt ? styles.countPillActive : null,
                ]}
                onPress={() => setSelectedPostCount(cnt)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.countPillText,
                    selectedPostCount === cnt ? styles.countPillTextActive : null,
                  ]}
                >
                  {cnt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* District vs State Scope Toggle */}
          <View style={styles.scopeRow}>
            <View style={styles.segmentToggle}>
              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  reachScope === 'district' ? styles.segmentBtnActive : null,
                ]}
                onPress={() => setReachScope('district')}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.segmentText,
                    reachScope === 'district' ? styles.segmentTextActive : null,
                  ]}
                >
                  District
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  reachScope === 'state' ? styles.segmentBtnActive : null,
                ]}
                onPress={() => setReachScope('state')}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.segmentText,
                    reachScope === 'state' ? styles.segmentTextActive : null,
                  ]}
                >
                  State
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.infoBtn}>
              <Info size={18} color="#64748B" />
            </TouchableOpacity>
          </View>

          {/* Location Notice Callout */}
          <View style={styles.reachNotice}>
            <Text style={styles.reachNoticeText}>
              📍 Your job will reach candidates in your {reachScope}.
            </Text>
          </View>
        </View>

        {/* PRICING PLANS SECTION (Dynamic by 1, 2, 3, 4 Postings) */}
        {selectedPostCount === 4 ? (
          /* 4+ Custom Plan / Contact Sales Card matching Website */
          <View style={styles.customPlanCard}>
            <View style={styles.customHead}>
              <View>
                <View style={styles.customBadge}>
                  <Text style={styles.customBadgeText}>CUSTOM PLAN</Text>
                </View>
                <View style={styles.customPriceRow}>
                  <Text style={styles.customPreText}>Starting at </Text>
                  <Text style={styles.customPriceAmt}>₹799</Text>
                  <Text style={styles.customPerText}> / posting</Text>
                </View>
                <Text style={styles.customSub}>
                  The more you hire, the less you pay.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.contactSalesBtn}
                onPress={handleSupportClick}
                activeOpacity={0.85}
              >
                <Phone size={15} color="#FFFFFF" />
                <Text style={styles.contactSalesText}>Contact Sales</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.customDivider} />

            <Text style={styles.customFeaturesTitle}>
              EVERYTHING IN 3+ POSTINGS, PLUS:
            </Text>

            <View style={styles.customFeatGrid}>
              {[
                'Lowest Price per Posting (₹799)',
                'Dedicated Account Manager',
                'Higher Database Access (500+ Profiles)',
                'Volume Discounts & Priority Dark-Store Routing',
                'Priority Phone & WhatsApp Support',
                'Custom District Radius Routing',
                'Enterprise Billing & GST Invoicing',
              ].map((feat, idx) => (
                <View key={idx} style={styles.featureItemRow}>
                  <Check size={15} color="#16A34A" strokeWidth={2.5} style={{ marginTop: 2, flexShrink: 0 }} />
                  <Text style={styles.featureItemText}>{feat}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : (
          /* 1, 2, 3 Postings Stacked Swipeable Card Deck */
          (() => {
            const currentPlans = PRICING_BY_POSTINGS[selectedPostCount] || PRICING_BY_POSTINGS[1];
            const safeIndex = Math.min(activePlanIndex, currentPlans.length - 1);

            const handleSwipeEnd = (endX: number) => {
              if (swipeStartX === null) return;
              const diff = swipeStartX - endX;
              if (diff > 40 && safeIndex < currentPlans.length - 1) {
                setActivePlanIndex(safeIndex + 1);
              } else if (diff < -40 && safeIndex > 0) {
                setActivePlanIndex(safeIndex - 1);
              }
              setSwipeStartX(null);
            };

            return (
              <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 }}>
                {/* Plan Switcher / Swipe Indicator Pills */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <View style={{ flexDirection: 'row', gap: 6 }}>
                    {currentPlans.map((p, i) => (
                      <TouchableOpacity
                        key={p.id}
                        onPress={() => setActivePlanIndex(i)}
                        style={{
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 999,
                          backgroundColor: safeIndex === i ? '#F97316' : '#F1F5F9',
                        }}
                      >
                        <Text style={{ fontSize: 12, fontWeight: '700', color: safeIndex === i ? '#FFFFFF' : '#475569' }}>
                          {p.name.split(' ')[0]}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <Text style={{ fontSize: 11, color: '#64748B', fontWeight: '600' }}>
                    ← Swipe cards →
                  </Text>
                </View>

                {/* Stacked Card Deck */}
                <View
                  style={{ position: 'relative', minHeight: 455, paddingTop: 16 }}
                  onTouchStart={(e: any) => setSwipeStartX(e.nativeEvent.touches[0].pageX)}
                  onTouchEnd={(e: any) => handleSwipeEnd(e.nativeEvent.changedTouches[0].pageX)}
                  onMouseDown={(e: any) => setSwipeStartX(e.clientX)}
                  onMouseUp={(e: any) => handleSwipeEnd(e.clientX)}
                >
                  {currentPlans.slice(0, safeIndex + 1).map((plan, idx) => {
                    const isTop = idx === safeIndex;
                    const offset = (safeIndex - idx) * 8;
                    return (
                      <View
                        key={plan.id}
                        style={[
                          styles.planCard,
                          plan.isPopular ? styles.planCardPopular : null,
                          {
                            position: idx === 0 ? 'relative' : 'absolute',
                            top: idx === 0 ? 0 : 16 - offset * 0.5,
                            left: 0,
                            right: 0,
                            width: '100%',
                            zIndex: idx + 1,
                            transform: [{ scale: isTop ? 1 : 0.97 }],
                            opacity: isTop ? 1 : 0.85,
                            shadowColor: '#0F172A',
                            shadowOffset: { width: 0, height: 6 },
                            shadowOpacity: isTop ? 0.12 : 0.04,
                            shadowRadius: 12,
                            elevation: isTop ? 6 : 2,
                          },
                        ]}
                      >
                        {plan.isPopular && (
                          <View style={[styles.popularBadge, { top: -12, zIndex: 20 }]}>
                            <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
                          </View>
                        )}

                        <Text style={styles.planCardName}>{plan.name}</Text>

                        {/* Price row */}
                        <View style={styles.priceRow}>
                          <Text style={styles.planPrice}>{plan.price}</Text>
                          <Text style={styles.planOriginalPrice}>{plan.originalPrice}</Text>
                          <View style={styles.discountBadge}>
                            <Text style={styles.discountText}>{plan.discount}</Text>
                          </View>
                        </View>

                        {/* Buy Plan CTA */}
                        <TouchableOpacity
                          style={[styles.buyPlanBtn, plan.isPopular ? styles.buyPlanBtnPopular : null]}
                          onPress={() => handleBuyPlan(plan)}
                          activeOpacity={0.85}
                        >
                          <Text style={[styles.buyPlanText, plan.isPopular ? styles.buyPlanTextPopular : null]}>
                            {plan.buttonLabel}
                          </Text>
                        </TouchableOpacity>

                        {/* Features List */}
                        <View style={styles.featuresList}>
                          {plan.features.map((feat, fIdx) => (
                            <View key={fIdx} style={styles.featureItemRow}>
                              {feat.included ? (
                                <Check size={14} color="#16A34A" strokeWidth={2.5} style={{ marginTop: 2, flexShrink: 0 }} />
                              ) : (
                                <X size={14} color="#EF4444" strokeWidth={2.5} style={{ marginTop: 2, flexShrink: 0 }} />
                              )}
                              <Text
                                style={[
                                  styles.featureItemText,
                                  !feat.included ? styles.featureItemDisabled : null,
                                ]}
                                numberOfLines={2}
                              >
                                {feat.text}
                              </Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>
            );
          })()
        )}

        {/* Plan footnotes */}
        <View style={styles.planFootnotes}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowPlanInfoModal(true)}
          >
            <Text style={styles.howWorksLink}>See how our plan works?</Text>
          </TouchableOpacity>
          <Text style={styles.gstNote}>*All prices are excluding GST.</Text>

          <View style={styles.contactSupportRow}>
            <Phone size={15} color="#475569" />
            <Text style={styles.contactSupportText}>
              For any queries, reach us at <Text style={{ fontWeight: '800' }}>08047360560</Text>
            </Text>
          </View>
        </View>

        {/* JOBS TRACKING SECTION (Screenshot 6) */}
        <View style={styles.jobsTrackingSection}>
          <View style={styles.jobFilterRow}>
            <TouchableOpacity
              style={[
                styles.jobFilterPill,
                jobFilterTab === 'all' ? styles.jobFilterPillActive : null,
              ]}
              onPress={() => setJobFilterTab('all')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.jobFilterText,
                  jobFilterTab === 'all' ? styles.jobFilterTextActive : null,
                ]}
              >
                0{employerJobs.length} All Jobs
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.jobFilterPill,
                jobFilterTab === 'active' ? styles.jobFilterPillActive : null,
              ]}
              onPress={() => setJobFilterTab('active')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.jobFilterText,
                  jobFilterTab === 'active' ? styles.jobFilterTextActive : null,
                ]}
              >
                0{employerJobs.length} Active
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.jobFilterPill,
                jobFilterTab === 'expired' ? styles.jobFilterPillActive : null,
              ]}
              onPress={() => setJobFilterTab('expired')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.jobFilterText,
                  jobFilterTab === 'expired' ? styles.jobFilterTextActive : null,
                ]}
              >
                00 Expired/Rejected
              </Text>
            </TouchableOpacity>
          </View>

          {/* Empty state / Jobs List */}
          {employerJobs.length === 0 ? (
            <View style={styles.emptyJobsBox}>
              <Text style={{ fontSize: 46 }}>🌧️</Text>
              <Text style={styles.emptyTitle}>Post your first job</Text>
              <Text style={styles.emptySub}>You can track all your job posts here</Text>

              <TouchableOpacity
                style={styles.postJobBtn}
                onPress={() => setCurrentStep('post_job')}
                activeOpacity={0.85}
              >
                <Text style={styles.postJobBtnText}>Post a job →</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={{ marginTop: 14 }}>
              {employerJobs.map((job) => (
                <View key={job.id} style={styles.postedJobCard}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={styles.postedJobTitle}>{job.title}</Text>
                    <View style={styles.activeBadge}>
                      <Text style={styles.activeBadgeText}>Active</Text>
                    </View>
                  </View>
                  <Text style={styles.postedJobCompany}>{job.company}</Text>
                  <Text style={styles.postedJobSalary}>{job.salary}</Text>
                  <Text style={styles.postedJobMeta}>
                    📍 {job.location} • {job.vacancies} Openings
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Help and Support Avatar Pill */}
      <TouchableOpacity
        style={styles.floatingHelpPill}
        onPress={() => setIsHelpOpen(true)}
        activeOpacity={0.85}
      >
        <View style={styles.helpAvatar}>
          <Text style={{ fontSize: 18 }}>👩‍💼</Text>
        </View>
        <View>
          <Text style={styles.helpTitle}>🎧 Help and Support</Text>
          <Text style={styles.helpSub}>How can we help you?</Text>
        </View>
      </TouchableOpacity>

      <HelpSupportModal
        visible={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      <Modal
        visible={showPlanInfoModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowPlanInfoModal(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.55)', justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <View style={{ width: '100%', maxWidth: 400, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, gap: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '800', color: '#0F172A' }}>How DeliverHire Plans Work</Text>
              <TouchableOpacity onPress={() => setShowPlanInfoModal(false)} style={{ padding: 4 }}>
                <X size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 12, fontWeight: '800', color: '#F97316' }}>1</Text>
                </View>
                <Text style={{ flex: 1, fontSize: 13, color: '#334155', lineHeight: 19 }}>
                  <Text style={{ fontWeight: '700', color: '#0F172A' }}>Choose a Plan:</Text> Pick Starter, Silver, or Gold based on your hiring volume.
                </Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 12, fontWeight: '800', color: '#F97316' }}>2</Text>
                </View>
                <Text style={{ flex: 1, fontSize: 13, color: '#334155', lineHeight: 19 }}>
                  <Text style={{ fontWeight: '700', color: '#0F172A' }}>Post & Hire:</Text> Publish delivery & staff jobs and get direct calls/applies from verified candidates.
                </Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 12, fontWeight: '800', color: '#F97316' }}>3</Text>
                </View>
                <Text style={{ flex: 1, fontSize: 13, color: '#334155', lineHeight: 19 }}>
                  <Text style={{ fontWeight: '700', color: '#0F172A' }}>GST & Invoices:</Text> All plan prices exclude 18% GST. Downloadable tax invoices are available in Order History.
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
              <TouchableOpacity
                onPress={() => Linking.openURL('tel:08047360560')}
                style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 11, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#F8FAFC' }}
              >
                <Phone size={15} color="#0F172A" />
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#0F172A' }}>Call Support</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setShowPlanInfoModal(false)}
                style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 11, borderRadius: 12, backgroundColor: '#F97316' }}
              >
                <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF' }}>Got it</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Payment Gateway Checkout Modal */}
      <Modal visible={!!checkoutPlan} transparent animationType="slide" onRequestClose={() => setCheckoutPlan(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.55)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, gap: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '900', color: '#0F172A' }}>Secure Checkout</Text>
              <TouchableOpacity onPress={() => setCheckoutPlan(null)}>
                <X size={22} color="#64748B" />
              </TouchableOpacity>
            </View>

            <View style={{ backgroundColor: '#F8FAFC', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#E2E8F0', gap: 6 }}>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#64748B', textTransform: 'uppercase' }}>
                Company & Billing Details
              </Text>
              <Text style={{ fontSize: 14, fontWeight: '800', color: '#0F172A' }}>
                {userProfile.name || 'DeliverHire Employer'}
              </Text>
              <Text style={{ fontSize: 12, color: '#475569' }}>
                📱 +91 {userProfile.phone || '9876543210'} • 📍 {userProfile.state || 'Mumbai'}
              </Text>
              <View style={{ borderTopWidth: 1, borderTopColor: '#E2E8F0', paddingTop: 8, marginTop: 4 }}>
                <Text style={{ fontSize: 14, fontWeight: '800', color: '#F97316' }}>
                  {checkoutPlan?.name} Plan (30 Days Validity)
                </Text>
                <Text style={{ fontSize: 13, color: '#0F172A', fontWeight: '700', marginTop: 2 }}>
                  Price: {checkoutPlan?.price} + 18% GST
                </Text>
              </View>
            </View>

            <View style={{ gap: 8 }}>
              {[
                { key: 'upi', label: 'UPI (GPay / PhonePe / Paytm)' },
                { key: 'card', label: 'Credit / Debit Card' },
                { key: 'netbanking', label: 'Net Banking' },
              ].map((m) => (
                <TouchableOpacity
                  key={m.key}
                  onPress={() => setPaymentMethod(m.key as any)}
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    borderWidth: 1.5,
                    borderColor: paymentMethod === m.key ? '#F97316' : '#E2E8F0',
                    backgroundColor: paymentMethod === m.key ? '#FFF7ED' : '#FFFFFF',
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '700', color: '#0F172A' }}>{m.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              onPress={handleConfirmPayment}
              style={{ backgroundColor: '#F97316', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 4 }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '800' }}>
                Pay {checkoutPlan?.price} Now
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* RECRUITER DRAWER MENU (Matching Screenshot 7) */}
      <Modal visible={isDrawerOpen} animationType="fade" transparent>
        <View style={styles.drawerOverlay}>
          <View style={styles.drawerCard}>
            {/* Drawer Header */}
            <View style={styles.drawerHeader}>
              <Logo size="sm" subtitle={true} />

              <TouchableOpacity onPress={() => setIsDrawerOpen(false)} style={{ padding: 4 }}>
                <X size={22} color="#0F172A" />
              </TouchableOpacity>
            </View>

            {/* Greeting */}
            <View style={styles.drawerGreeting}>
              <Text style={styles.greetHi}>Hi,</Text>
              <Text style={styles.greetPhone}>
                {userProfile.phone ? `+91 ${userProfile.phone}` : 'Employer Partner'}
              </Text>
            </View>

            <View style={styles.drawerDivider} />

            {/* Menu Links */}
            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                setIsDrawerOpen(false);
                setCurrentStep('onboarding_profile');
              }}
              activeOpacity={0.7}
            >
              <User size={20} color="#64748B" />
              <Text style={styles.drawerItemText}>My Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                setIsDrawerOpen(false);
                alert('No payment transactions yet.');
              }}
              activeOpacity={0.7}
            >
              <CreditCard size={20} color="#64748B" />
              <Text style={styles.drawerItemText}>Payment History</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                setIsDrawerOpen(false);
                setCurrentStep('post_job');
              }}
              activeOpacity={0.7}
            >
              <FilePlus size={20} color="#64748B" />
              <Text style={styles.drawerItemText}>Post a Job</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                setIsDrawerOpen(false);
                setRoleLookingFor('job');
                setCurrentStep('role_select');
              }}
              activeOpacity={0.7}
            >
              <Briefcase size={20} color="#64748B" />
              <Text style={styles.drawerItemText}>Switch to Candidate (Find a Job)</Text>
            </TouchableOpacity>

            <View style={styles.drawerDivider} />

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => {
                setIsDrawerOpen(false);
                resetOnboarding();
              }}
              activeOpacity={0.7}
            >
              <LogOut size={20} color="#64748B" />
              <Text style={styles.drawerItemText}>Log Out</Text>
            </TouchableOpacity>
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
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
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
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderLeftColor: '#FFFFFF',
    borderTopWidth: 5,
    borderTopColor: 'transparent',
    borderBottomWidth: 5,
    borderBottomColor: 'transparent',
    marginLeft: 2,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  logoSubText: {
    color: '#0F172A',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerPostBtn: {
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  headerPostText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  hamburgerBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  planBanner: {
    backgroundColor: '#EEF2FF',
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  planBannerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E1B4B',
    marginBottom: 6,
  },
  planBannerSub: {
    fontSize: 13,
    color: '#4338CA',
    textAlign: 'center',
    lineHeight: 18,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 14,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  notifSub: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16,
  },
  sectionBlock: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  postCountRow: {
    flexDirection: 'row',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  countPill: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  countPillActive: {
    backgroundColor: '#F97316',
  },
  countPillText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#475569',
  },
  countPillTextActive: {
    color: '#0F172A',
    fontWeight: '800',
  },
  scopeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 16,
  },
  segmentToggle: {
    flexDirection: 'row',
    backgroundColor: '#475569',
    borderRadius: 20,
    padding: 3,
    width: 220,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 18,
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  segmentTextActive: {
    color: '#0F172A',
    fontWeight: '800',
  },
  infoBtn: {
    padding: 4,
  },
  reachNotice: {
    backgroundColor: '#FEF9C3',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 12,
    alignItems: 'center',
  },
  reachNoticeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#854D0E',
  },
  plansCarousel: {
    marginTop: 18,
    flexGrow: 0,
  },
  plansCarouselContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 12,
  },
  planCard: {
    width: 260,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    padding: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    position: 'relative',
  },
  planCardPopular: {
    borderColor: '#F97316',
    borderWidth: 2,
    backgroundColor: '#FFFFFF',
    shadowColor: '#F97316',
    shadowOpacity: 0.15,
  },
  popularBadge: {
    position: 'absolute',
    top: -11,
    right: 14,
    backgroundColor: '#F97316',
    borderRadius: 10,
    paddingVertical: 3,
    paddingHorizontal: 8,
    zIndex: 10,
  },
  popularBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  planCardName: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
    flexWrap: 'wrap',
  },
  planPrice: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  planOriginalPrice: {
    fontSize: 13,
    color: '#94A3B8',
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    borderWidth: 1,
    borderColor: '#F97316',
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  discountText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#EA580C',
  },
  buyPlanBtn: {
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  buyPlanBtnPopular: {
    backgroundColor: '#F97316',
    borderColor: '#F97316',
  },
  buyPlanText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  buyPlanTextPopular: {
    color: '#FFFFFF',
  },
  // Custom Plan (4+ Postings)
  customPlanCard: {
    marginHorizontal: 16,
    marginTop: 18,
    borderRadius: 18,
    borderWidth: 1.8,
    borderColor: '#FED7AA',
    backgroundColor: '#FFF7ED',
    padding: 18,
  },
  customHead: {
    flexDirection: 'column',
    gap: 12,
  },
  customBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F97316',
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
    marginBottom: 6,
  },
  customBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  customPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginBottom: 4,
  },
  customPreText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  customPriceAmt: {
    fontSize: 26,
    fontWeight: '900',
    color: '#0F172A',
  },
  customPerText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  customSub: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
    marginBottom: 6,
  },
  contactSalesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#F97316',
    borderRadius: 10,
    paddingVertical: 12,
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  contactSalesText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  customDivider: {
    height: 1,
    backgroundColor: '#FED7AA',
    marginVertical: 16,
  },
  customFeaturesTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#EA580C',
    letterSpacing: 0.6,
    marginBottom: 12,
  },
  customFeatGrid: {
    gap: 10,
  },
  featuresList: {
    gap: 9,
  },
  featureItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  featureItemText: {
    fontSize: 12,
    color: '#334155',
    flex: 1,
    lineHeight: 16,
    fontWeight: '500',
  },
  featureItemDisabled: {
    color: '#94A3B8',
  },
  planFootnotes: {
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  howWorksLink: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
    textDecorationLine: 'underline',
  },
  gstNote: {
    fontSize: 12,
    color: '#64748B',
    fontStyle: 'italic',
    marginTop: 4,
  },
  contactSupportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
  },
  contactSupportText: {
    fontSize: 13,
    color: '#334155',
  },
  jobsTrackingSection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  jobFilterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  jobFilterPill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  jobFilterPillActive: {
    borderColor: '#F97316',
    backgroundColor: '#FFFBEB',
  },
  jobFilterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  jobFilterTextActive: {
    color: '#B45309',
    fontWeight: '700',
  },
  emptyJobsBox: {
    alignItems: 'center',
    paddingVertical: 36,
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 12,
    marginBottom: 4,
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 18,
  },
  postJobBtn: {
    backgroundColor: '#F97316', // DeliverHire Primary Orange
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  postJobBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  postedJobCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  postedJobTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  activeBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  activeBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  postedJobCompany: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  postedJobSalary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
    marginTop: 4,
  },
  postedJobMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  floatingHelpPill: {
    position: 'absolute',
    bottom: 20,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingVertical: 8,
    paddingHorizontal: 14,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  helpAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEF08A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
  },
  helpSub: {
    fontSize: 10,
    color: '#64748B',
  },
  drawerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
    width: '100%',
    alignItems: 'flex-start',
  },
  drawerCard: {
    width: '80%',
    maxWidth: 340,
    height: '100%',
    backgroundColor: '#FFFFFF',
    paddingTop: 24,
    paddingHorizontal: 20,
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  drawerGreeting: {
    marginBottom: 18,
  },
  greetHi: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  greetPhone: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 2,
  },
  drawerDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
  },
  drawerItemText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
});

