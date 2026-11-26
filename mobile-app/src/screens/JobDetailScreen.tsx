import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Building2,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Heart,
  Share2,
  MoreVertical,
  Bike,
  FileCheck,
  Fuel,
  Clock,
  Sparkles,
  Copy,
  ChevronRight,
  ExternalLink,
  Send,
  Check
} from 'lucide-react';

export const JobDetailScreen: React.FC = () => {
  const { selectedJob, setSelectedJob, jobs, callHr, chatWhatsapp, toggleSaveJob, savedJobIds } = useApp();
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!selectedJob) return null;

  const isSaved = savedJobIds.includes(selectedJob.id);

  // Similar jobs based on category or location, excluding current job
  const similarJobs = jobs
    .filter((j) => j.id !== selectedJob.id && (j.category === selectedJob.category || j.jobType === selectedJob.jobType))
    .slice(0, 4);

  const shareUrl = `https://deliverhire.com/jobs/${selectedJob.id}`;
  const shareText = `*${selectedJob.title}* at *${selectedJob.company}*\n💰 Salary: ${selectedJob.salary}\n📍 Location: ${selectedJob.location}\n🛵 Apply directly on DeliverHire App: ${shareUrl}`;

  // Robust Cross-Platform Share Trigger
  const handleShareClick = async () => {
    if (typeof navigator !== 'undefined' && (navigator as any).share) {
      try {
        await (navigator as any).share({
          title: `${selectedJob.title} - DeliverHire`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err: any) {
        // If user cancelled, do not force modal; otherwise open modal sheet
        if (err?.name === 'AbortError') return;
      }
    }
    // Fallback: Open bottom share sheet immediately
    setShowShareModal(true);
  };

  const handleShareWhatsApp = (e?: any) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setShowShareModal(false);
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank');
    }
  };

  const handleCopyLink = (e?: any) => {
    if (e && e.stopPropagation) e.stopPropagation();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl);
      } else if (typeof document !== 'undefined') {
        const tempInput = document.createElement('textarea');
        tempInput.value = shareUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedLink(true);
      setTimeout(() => {
        setCopiedLink(false);
        setShowShareModal(false);
      }, 1400);
    } catch {}
  };

  const handleOtherAppsShare = (e?: any) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setShowShareModal(false);
    if (typeof navigator !== 'undefined' && (navigator as any).share) {
      try {
        (navigator as any).share({
          title: selectedJob.title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {}
    }
    // Fallback: Mail or Twitter/SMS intent
    const mailUrl = `mailto:?subject=${encodeURIComponent(selectedJob.title)}&body=${encodeURIComponent(shareText)}`;
    if (typeof window !== 'undefined') {
      window.open(mailUrl, '_blank');
    }
  };

  return (
    <View style={styles.modalWrapper}>
      {/* Top Navbar: Clean back button & title only */}
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => setSelectedJob(null)} activeOpacity={0.7}>
          <ArrowLeft size={22} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.navTitle} numberOfLines={1}>Job Details</Text>
        <TouchableOpacity onPress={() => setShowShareModal(true)} style={styles.navIconBtn} activeOpacity={0.7}>
          <MoreVertical size={20} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Main Job Post Card with Title, Company & In-Post Like/Share Buttons */}
        <View style={styles.headerCard}>
          <View style={styles.postTopRow}>
            <View style={styles.verifiedRow}>
              <ShieldCheck size={14} color="#F97316" />
              <Text style={styles.verifiedText}>Verified Fleet Hiring Partner</Text>
            </View>

            {/* In-Post Like, Share & Three-Dot Actions */}
            <View style={styles.postActionsRow}>
              <TouchableOpacity
                onPress={() => toggleSaveJob(selectedJob.id)}
                style={[styles.postActionBtn, isSaved && styles.postActionBtnSaved]}
                activeOpacity={0.7}
              >
                <Heart
                  size={19}
                  color={isSaved ? '#EF4444' : '#64748B'}
                  fill={isSaved ? '#EF4444' : 'none'}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleShareClick}
                style={styles.postActionBtn}
                activeOpacity={0.7}
              >
                <Share2 size={19} color="#64748B" />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowShareModal(true)}
                style={styles.postActionBtn}
                activeOpacity={0.7}
              >
                <MoreVertical size={19} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Job Title and Company directly inside the post card */}
          <Text style={styles.title}>{selectedJob.title}</Text>
          <View style={styles.companyRow}>
            <Building2 size={15} color="#F97316" />
            <Text style={styles.company}>{selectedJob.company}</Text>
          </View>

          <View style={styles.salaryCard}>
            <Text style={styles.salaryLabel}>Monthly Fixed + Incentives</Text>
            <Text style={styles.salaryValue}>{selectedJob.salary}</Text>
          </View>

          <View style={styles.infoRow}>
            <MapPin size={16} color="#F97316" />
            <Text style={styles.infoText}>{selectedJob.location}</Text>
          </View>
        </View>

        {/* Delivery Perks & Allowances Badge Box */}
        <View style={styles.perksCard}>
          <Text style={styles.perksTitle}>🛵 Delivery Perks & Benefits</Text>
          <View style={styles.perkGrid}>
            <View style={styles.perkItem}>
              <Fuel size={16} color="#F97316" />
              <Text style={styles.perkText}>{selectedJob.fuelAllowance || '₹4.00/km Fuel Allowance'}</Text>
            </View>
            <View style={styles.perkItem}>
              <Sparkles size={16} color="#16A34A" />
              <Text style={styles.perkText}>{selectedJob.incentives || 'Per-delivery bonus + Daily payout'}</Text>
            </View>
            <View style={styles.perkItem}>
              <Bike size={16} color="#F97316" />
              <Text style={styles.perkText}>Own Bike or EV Welcome</Text>
            </View>
            <View style={styles.perkItem}>
              <Clock size={16} color="#854D0E" />
              <Text style={styles.perkText}>Flexible Day / Night Shifts</Text>
            </View>
          </View>
        </View>

        {/* Highlights */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Job Highlights</Text>
          <View style={styles.grid2Col}>
            <View style={styles.gridCol}>
              <Text style={styles.key}>Job Type</Text>
              <Text style={styles.val}>{selectedJob.jobType}</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.key}>Vacancies</Text>
              <Text style={styles.val}>{selectedJob.vacancies} Openings</Text>
            </View>
          </View>
          <View style={styles.grid2Col}>
            <View style={styles.gridCol}>
              <Text style={styles.key}>Category</Text>
              <Text style={styles.val}>{selectedJob.category}</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={styles.key}>Joining</Text>
              <Text style={styles.val}>Immediate (Within 24 hrs)</Text>
            </View>
          </View>
        </View>

        {/* Requirements */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Candidate Requirements</Text>
          <View style={styles.reqRow}>
            <CheckCircle2 size={16} color="#16A34A" />
            <Text style={styles.reqText}>Two-Wheeler (Bike / Scooter / Electric Scooter)</Text>
          </View>
          <View style={styles.reqRow}>
            <CheckCircle2 size={16} color="#16A34A" />
            <Text style={styles.reqText}>Valid Indian Driving Licence (Learner or Permanent)</Text>
          </View>
          <View style={styles.reqRow}>
            <CheckCircle2 size={16} color="#16A34A" />
            <Text style={styles.reqText}>Android Smartphone with active internet connection</Text>
          </View>
          <View style={styles.reqRow}>
            <CheckCircle2 size={16} color="#16A34A" />
            <Text style={styles.reqText}>Aadhaar Card and Active Bank Account for payouts</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Full Job Description</Text>
          <Text style={styles.descText}>
            {selectedJob.description ||
              `Urgently hiring for ${selectedJob.title} in ${selectedJob.location}. Connect directly with hiring manager without any middleman or registration fee. 100% free direct job through DeliverHire.`}
          </Text>
        </View>

        {/* SIMILAR JOBS SECTION (Same Page Recommendation) */}
        {similarJobs.length > 0 && (
          <View style={styles.similarSection}>
            <View style={styles.similarHeaderRow}>
              <Text style={styles.similarSectionTitle}>Similar Jobs for You</Text>
              <Text style={styles.similarSubtitle}>Near {selectedJob.location.split(',')[0]}</Text>
            </View>

            {similarJobs.map((simJob) => {
              const isSimSaved = savedJobIds.includes(simJob.id);
              return (
                <TouchableOpacity
                  key={simJob.id}
                  style={styles.similarJobCard}
                  onPress={() => setSelectedJob(simJob)}
                  activeOpacity={0.85}
                >
                  <View style={styles.simCardHeader}>
                    <View style={styles.simBadge}>
                      <Text style={styles.simBadgeText}>{simJob.jobType}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={(e) => {
                        e.stopPropagation();
                        toggleSaveJob(simJob.id);
                      }}
                      style={styles.simHeartBtn}
                    >
                      <Heart
                        size={17}
                        color={isSimSaved ? '#EF4444' : '#94A3B8'}
                        fill={isSimSaved ? '#EF4444' : 'none'}
                      />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.simJobTitle} numberOfLines={1}>{simJob.title}</Text>
                  <Text style={styles.simJobCompany}>{simJob.company}</Text>

                  <View style={styles.simSalaryRow}>
                    <Text style={styles.simSalaryText}>{simJob.salary}</Text>
                    <View style={styles.simLocationRow}>
                      <MapPin size={13} color="#F97316" />
                      <Text style={styles.simLocationText} numberOfLines={1}>{simJob.location}</Text>
                    </View>
                  </View>

                  <View style={styles.simFooterRow}>
                    <View style={styles.simViewDetailsBtn}>
                      <Text style={styles.simViewDetailsText}>View Details</Text>
                      <ChevronRight size={14} color="#FFFFFF" />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View style={styles.footerBar}>
        <TouchableOpacity style={styles.chatFooterBtn} onPress={() => chatWhatsapp(selectedJob)} activeOpacity={0.8}>
          <MessageCircle size={18} color="#16A34A" />
          <Text style={styles.chatFooterText}>Chat HR</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.callFooterBtn} onPress={() => callHr(selectedJob)} activeOpacity={0.85}>
          <Phone size={18} color="#FFFFFF" />
          <Text style={styles.callFooterText}>Call HR Directly</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Share Sheet (Custom Overlay - 100% Guaranteed Touch Responsive on Web & Native) */}
      {showShareModal && (
        <View style={styles.modalOverlay}>
          {/* Backdrop Tap to close */}
          <TouchableOpacity
            style={styles.backdropPressable}
            activeOpacity={1}
            onPress={() => setShowShareModal(false)}
          />

          <View style={styles.shareSheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Share Job Opening</Text>
            <Text style={styles.sheetSubtitle}>{selectedJob.title} • {selectedJob.company}</Text>

            <View style={styles.sheetOptions}>
              {/* WhatsApp Share Button */}
              <TouchableOpacity
                style={[styles.sheetOptionItem, { backgroundColor: '#F0FDF4', borderColor: '#BBF7D0' }]}
                onPress={handleShareWhatsApp}
                activeOpacity={0.7}
              >
                <View style={[styles.sheetIconCircle, { backgroundColor: '#22C55E' }]}>
                  <Send size={18} color="#FFFFFF" />
                </View>
                <View style={styles.sheetOptionTextCol}>
                  <Text style={styles.sheetOptionTitle}>Share on WhatsApp</Text>
                  <Text style={styles.sheetOptionDesc}>Send directly to friends or WhatsApp groups</Text>
                </View>
                <ChevronRight size={18} color="#22C55E" />
              </TouchableOpacity>

              {/* Copy Link Button */}
              <TouchableOpacity
                style={[styles.sheetOptionItem, { backgroundColor: '#FFF7ED', borderColor: '#FED7AA' }]}
                onPress={handleCopyLink}
                activeOpacity={0.7}
              >
                <View style={[styles.sheetIconCircle, { backgroundColor: '#F97316' }]}>
                  {copiedLink ? <Check size={18} color="#FFFFFF" /> : <Copy size={18} color="#FFFFFF" />}
                </View>
                <View style={styles.sheetOptionTextCol}>
                  <Text style={[styles.sheetOptionTitle, copiedLink && { color: '#EA580C' }]}>
                    {copiedLink ? 'Link Copied to Clipboard! ✓' : 'Copy Job Link'}
                  </Text>
                  <Text style={styles.sheetOptionDesc}>
                    {copiedLink ? 'You can now paste it anywhere' : 'Copy direct link to share'}
                  </Text>
                </View>
                <ChevronRight size={18} color="#F97316" />
              </TouchableOpacity>

              {/* Other Apps Share Button */}
              <TouchableOpacity
                style={styles.sheetOptionItem}
                onPress={handleOtherAppsShare}
                activeOpacity={0.7}
              >
                <View style={[styles.sheetIconCircle, { backgroundColor: '#0F172A' }]}>
                  <Share2 size={18} color="#FFFFFF" />
                </View>
                <View style={styles.sheetOptionTextCol}>
                  <Text style={styles.sheetOptionTitle}>Other Apps</Text>
                  <Text style={styles.sheetOptionDesc}>Telegram, SMS, Email, Facebook</Text>
                </View>
                <ChevronRight size={18} color="#64748B" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.sheetCancelBtn}
              onPress={() => setShowShareModal(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  modalWrapper: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F8FAFC',
    zIndex: 999,
  },
  navbar: {
    height: 54,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backBtn: {
    padding: 6,
  },
  navTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  navIconBtn: {
    padding: 6,
  },
  content: {
    padding: 16,
    paddingBottom: 95,
  },
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  postTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EA580C',
  },
  postActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  postActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  postActionBtnSaved: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
    lineHeight: 26,
    marginBottom: 4,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  company: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
  },
  salaryCard: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  salaryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EA580C',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  salaryValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#C2410C',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  perksCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  perksTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  perkGrid: {
    gap: 8,
  },
  perkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  perkText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  grid2Col: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  gridCol: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  key: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
  val: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 2,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  reqText: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '600',
    flex: 1,
  },
  descText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#475569',
    fontWeight: '500',
  },
  similarSection: {
    marginTop: 12,
    marginBottom: 20,
  },
  similarHeaderRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  similarSectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
  },
  similarSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  similarJobCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  simCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  simBadge: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  simBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#EA580C',
  },
  simHeartBtn: {
    padding: 4,
  },
  simJobTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  simJobCompany: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 8,
  },
  simSalaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  simSalaryText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#C2410C',
  },
  simLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    maxWidth: '50%',
  },
  simLocationText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  simFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
  },
  simViewDetailsBtn: {
    backgroundColor: '#F97316',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  simViewDetailsText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  footerBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 12,
  },
  chatFooterBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F0FDF4',
    borderWidth: 1.5,
    borderColor: '#86EFAC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  chatFooterText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#16A34A',
  },
  callFooterBtn: {
    flex: 2,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F97316',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  callFooterText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'flex-end',
    zIndex: 99999,
  },
  backdropPressable: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  shareSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingBottom: 34,
    zIndex: 100000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  sheetHandle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#CBD5E1',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
  },
  sheetSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 20,
  },
  sheetOptions: {
    gap: 10,
    marginBottom: 18,
  },
  sheetOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  sheetIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  sheetOptionTextCol: {
    flex: 1,
  },
  sheetOptionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },
  sheetOptionDesc: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  sheetCancelBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetCancelText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
});
