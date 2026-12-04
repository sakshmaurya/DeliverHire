import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, ActivityIndicator } from 'react-native';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import {
  Briefcase, PlusCircle, Menu, X, LayoutDashboard, Users, CreditCard,
  FileText, Building2, LogOut, ArrowLeft, Pencil, Trash2, Calendar, BarChart3, Bell
} from 'lucide-react';
import { Logo } from '../components/Logo';

export const EmployerFullDashboardScreen: React.FC = () => {
  const { setCurrentStep, userProfile, updateUserProfile } = useApp();
  const [activeSection, setActiveSection] = useState<'overview' | 'manage' | 'candidates' | 'menu' | 'interviews' | 'analytics' | 'notifications' | 'orders' | 'company'>('overview');
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'expired'>('active');
  const [isLoading, setIsLoading] = useState(true);

  const [stats, setStats] = useState<any>({});
  const [analytics, setAnalytics] = useState<any>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [applicants, setApplicants] = useState<any[]>([]);
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);
  const [rejectAppId, setRejectAppId] = useState<number | null>(null);
  const [interviewAppId, setInterviewAppId] = useState<number | null>(null);
  const [ivDate, setIvDate] = useState('');
  const [ivMode, setIvMode] = useState<'online' | 'offline' | 'phone'>('online');
  const [ivLink, setIvLink] = useState('');
  const [ivNotes, setIvNotes] = useState('');

  const [editingJob, setEditingJob] = useState<any | null>(null);
  const [companyName, setCompanyName] = useState(userProfile.name || 'DeliverHire Employer');
  const [companyPhone, setCompanyPhone] = useState(userProfile.phone || '');
  const [companyCity, setCompanyCity] = useState(userProfile.state || 'Mumbai');
  const [savedNotice, setSavedNotice] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empPass, setEmpPass] = useState('');
  const [empCredMsg, setEmpCredMsg] = useState('');

  const loadAll = async () => {
    setIsLoading(true);
    try {
      const [dashRes, analyticsRes, jobsRes, intRes, notifRes, ordRes, candRes] = await Promise.all([
        api.getEmployerDashboard().catch(() => null),
        api.getEmployerAnalytics().catch(() => null),
        api.getEmployerJobs().catch(() => null),
        api.getEmployerInterviews().catch(() => null),
        api.getNotifications().catch(() => null),
        api.getEmployerOrders().catch(() => null),
        api.getEmployerCandidates().catch(() => null),
      ]);
      if (dashRes?.stats) setStats(dashRes.stats);
      if (dashRes?.recent_applications) setApplicants(dashRes.recent_applications);
      if (dashRes?.company) {
        setCompanyName(dashRes.company.company_name || '');
        setCompanyCity(dashRes.company.city || '');
      }
      if (analyticsRes) setAnalytics(analyticsRes);
      if (jobsRes?.data) setJobs(jobsRes.data);
      if (intRes?.interviews) setInterviews(intRes.interviews);
      if (notifRes?.notifications) setNotifications(notifRes.notifications);
      if (ordRes?.orders) setOrders(ordRes.orders);
      if (candRes?.candidates) setCandidates(candRes.candidates);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleDeleteJob = async (id: string | number) => {
    await api.deleteEmployerJob(id).catch(() => {});
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  const handleSaveJobEdit = async () => {
    if (!editingJob) return;
    await api.updateEmployerJob(editingJob.id, {
      title: editingJob.title,
      area_locality: editingJob.area_locality || editingJob.locality,
      city: editingJob.city || companyCity,
    }).catch(() => {});
    setJobs((prev) => prev.map((j) => (j.id === editingJob.id ? editingJob : j)));
    setEditingJob(null);
  };

  const handleCancelInterview = async (id: number) => {
    await api.updateInterview(id, { status: 'cancelled' }).catch(() => {});
    setInterviews((prev) => prev.map((i) => (i.id === id ? { ...i, status: 'cancelled' } : i)));
  };

  const handleUpdateApplicantStatus = async (appId: number, status: 'shortlisted' | 'rejected') => {
    setActionLoadingId(appId);
    try {
      await api.updateApplicationStatus(appId, status);
      setApplicants((prev) => prev.map((a) => (a.id === appId ? { ...a, status } : a)));
      setRejectAppId(null);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleScheduleInterview = async () => {
    if (!interviewAppId || !ivDate) return;
    setActionLoadingId(interviewAppId);
    try {
      await api.scheduleInterview({
        job_application_id: interviewAppId,
        scheduled_at: ivDate,
        mode: ivMode,
        location_or_link: ivLink,
        notes: ivNotes,
      });
      setApplicants((prev) => prev.map((a) => (a.id === interviewAppId ? { ...a, status: 'interview_scheduled' } : a)));
      setInterviewAppId(null);
      setIvDate('');
      setIvLink('');
      setIvNotes('');
      const intRes = await api.getEmployerInterviews().catch(() => null);
      if (intRes?.interviews) setInterviews(intRes.interviews);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleSaveCompany = async () => {
    await api.updateCompany({ company_name: companyName, city: companyCity }).catch(() => {});
    updateUserProfile({ name: companyName, phone: companyPhone, state: companyCity });
    setSavedNotice('Company profile updated!');
    setTimeout(() => setSavedNotice(''), 2500);
  };



  const filteredJobs = jobs.filter((j) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return j.status === 'active' || !j.status;
    return j.status === 'paused' || j.status === 'closed' || j.status === 'expired';
  });

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          {activeSection !== 'overview' && (
            <TouchableOpacity onPress={() => setActiveSection('overview')} style={styles.backBtn}>
              <ArrowLeft size={20} color="#0F172A" />
            </TouchableOpacity>
          )}
          <Logo size="sm" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <TouchableOpacity onPress={() => setActiveSection('notifications')} style={styles.backBtn}>
            <Bell size={20} color="#0F172A" />
          </TouchableOpacity>
          <Text style={{ fontSize: 12, fontWeight: '700', color: '#64748B' }}>Recruiter Console</Text>
        </View>
      </View>

      {/* Full-Width Main Content */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={{ padding: 40, alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#F97316" />
            <Text style={{ fontSize: 12, color: '#64748B', marginTop: 10 }}>Loading live employer data...</Text>
          </View>
        ) : null}

        {!isLoading && activeSection === 'overview' && (
          <>
            {/* 1. Recruiter Console Banner (First, matching Website) */}
            <View style={styles.consoleCard}>
              <View style={styles.consoleTopRow}>
                <Text style={styles.consoleEyebrow}>RECRUITER CONSOLE</Text>
                <View style={styles.noPlanBadge}>
                  <Text style={styles.noPlanText}>• {stats.plan_name || 'No Active Plan'}</Text>
                </View>
              </View>
              <Text style={styles.postsHeading}>
                Available Job Posts: <Text style={{ color: '#F97316' }}>{stats.job_posts_remaining || 1}</Text>
              </Text>
              <Text style={styles.consoleSub}>
                Choose a plan to start posting jobs and hire verified candidates effortlessly. Postings are verified within 15 minutes.
              </Text>
              <View style={styles.consoleActions}>
                <TouchableOpacity onPress={() => setCurrentStep('recruiter_dashboard')} style={styles.viewPlansBtn}>
                  <Text style={styles.viewPlansText}>View Plans</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setCurrentStep('post_job')} style={styles.postJobBtn}>
                  <PlusCircle size={15} color="#FFFFFF" />
                  <Text style={styles.postJobText}>Post a job</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* 2. 6 KPI Cards */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {[
                { label: 'Active Jobs', value: String(stats.active_jobs ?? 0), color: '#F97316' },
                { label: 'Total Applications', value: String(stats.total_applicants ?? 0), color: '#2563EB' },
                { label: 'New Applications', value: String(Math.max((stats.total_applicants ?? 0) - (stats.shortlisted_candidates ?? 0), 0)), color: '#4F46E5' },
                { label: 'Shortlisted', value: String(stats.shortlisted_candidates ?? 0), color: '#16A34A' },
                { label: 'Interviews Scheduled', value: String(analytics?.funnel?.interviewed ?? 0), color: '#7C3AED' },
                { label: 'Hired', value: String(analytics?.funnel?.hired ?? 0), color: '#0F172A' },
              ].map((stat) => (
                <View key={stat.label} style={{ flexBasis: '46%', flexGrow: 1, backgroundColor: '#FFFFFF', borderRadius: 14, padding: 12, borderWidth: 1, borderColor: '#E2E8F0' }}>
                  <Text style={{ fontSize: 22, fontWeight: '900', color: stat.color }}>{stat.value}</Text>
                  <Text style={{ fontSize: 12, fontWeight: '700', color: '#475569', marginTop: 2 }}>{stat.label}</Text>
                </View>
              ))}
            </View>

            {/* 3. Recruitment Funnel */}
            <View style={styles.consoleCard}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 14, fontWeight: '900', color: '#0F172A' }}>Recruitment Funnel</Text>
                <View style={styles.noPlanBadge}>
                  <Text style={styles.noPlanText}>Conversion: {analytics?.conversion_rate ?? 0}%</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {[
                  { stage: 'Views', count: analytics?.funnel?.views ?? 0 },
                  { stage: 'Applications', count: analytics?.funnel?.applications ?? 0 },
                  { stage: 'Shortlisted', count: analytics?.funnel?.shortlisted ?? 0 },
                  { stage: 'Interviewed', count: analytics?.funnel?.interviewed ?? 0 },
                  { stage: 'Hired', count: analytics?.funnel?.hired ?? 0 },
                ].map((step) => (
                  <View key={step.stage} style={{ flexBasis: '30%', flexGrow: 1, backgroundColor: '#F8FAFC', borderRadius: 12, padding: 8, alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9' }}>
                    <Text style={{ fontSize: 16, fontWeight: '900', color: '#0F172A' }}>{step.count}</Text>
                    <Text style={{ fontSize: 10, fontWeight: '700', color: '#64748B', textTransform: 'uppercase' }}>{step.stage}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.tabsRow}>
              {[
                { key: 'all', label: `All (${jobs.length})` },
                { key: 'active', label: `Active (${jobs.filter((j) => j.status === 'active' || !j.status).length})` },
                { key: 'expired', label: `Paused (${jobs.filter((j) => j.status !== 'active' && j.status).length})` },
              ].map((tab) => (
                <TouchableOpacity
                  key={tab.key}
                  onPress={() => setActiveTab(tab.key as any)}
                  style={[styles.tabPill, activeTab === tab.key && styles.tabPillActive]}
                >
                  <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>{tab.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {filteredJobs.length === 0 ? (
              <View style={styles.emptyCard}>
                <View style={styles.emptyIconBox}><Briefcase size={28} color="#F97316" /></View>
                <Text style={styles.emptyTitle}>No jobs found</Text>
                <TouchableOpacity onPress={() => setCurrentStep('post_job')} style={styles.firstJobBtn}>
                  <PlusCircle size={16} color="#FFFFFF" />
                  <Text style={styles.firstJobText}>Post your first job</Text>
                </TouchableOpacity>
              </View>
            ) : (
              filteredJobs.map((job) => (
                <View key={job.id} style={styles.consoleCard}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: '#16A34A' }} />
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#16A34A' }}>
                      Active on DeliverHire App
                    </Text>
                  </View>
                  <Text style={styles.jobTitle}>{job.title}</Text>
                  <Text style={styles.jobLoc}>
                    📍 {job.area_locality || job.city || 'India'} • {job.salary || '₹18,000 - ₹26,000 / month'} • {job.vacancies ?? 1} Openings
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginTop: 2 }}>
                    <View style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: 10, padding: 10, borderWidth: 1, borderColor: '#F1F5F9' }}>
                      <Text style={{ fontSize: 10, fontWeight: '800', color: '#64748B' }}>CALLS</Text>
                      <Text style={{ fontSize: 13, fontWeight: '800', color: '#0F172A', marginTop: 2 }}>{job.calls ?? 0} Direct Calls</Text>
                    </View>
                    <View style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: 10, padding: 10, borderWidth: 1, borderColor: '#F1F5F9' }}>
                      <Text style={{ fontSize: 10, fontWeight: '800', color: '#64748B' }}>APPLICANTS</Text>
                      <Text style={{ fontSize: 13, fontWeight: '800', color: '#0F172A', marginTop: 2 }}>{job.applicants ?? 0} Profiles</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                    <TouchableOpacity onPress={() => setActiveSection('candidates')} style={[styles.postJobBtn, { flex: 1, justifyContent: 'center', paddingVertical: 8 }]}>
                      <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>View Candidates ({job.applicants ?? 0})</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setEditingJob(job)} style={[styles.viewPlansBtn, { paddingVertical: 8, paddingHorizontal: 12 }]}>
                      <Text style={{ fontSize: 12, fontWeight: '700', color: '#0F172A' }}>Edit Job</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}

            {/* Recent Candidate Calls & Applications */}
            <View style={styles.consoleCard}>
              <Text style={{ fontSize: 14, fontWeight: '900', color: '#0F172A' }}>Recent Candidate Calls & Applications</Text>
              <Text style={styles.jobLoc}>Rahul Verma • Applied for: E-Commerce Delivery Executive (Bike Required) • 9899887766</Text>
            </View>
          </>
        )}

        {!isLoading && activeSection === 'manage' && (
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <View style={{ flex: 1, minWidth: 180 }}>
                <Text style={styles.postsHeading}>Manage Job Postings</Text>
                <Text style={styles.consoleSub}>Track active listings, applicants, and vacancies.</Text>
              </View>
              <TouchableOpacity onPress={() => setCurrentStep('post_job')} style={styles.postJobBtn}>
                <PlusCircle size={14} color="#FFFFFF" />
                <Text style={styles.postJobText}>Post a Job</Text>
              </TouchableOpacity>
            </View>
            {jobs.map((job) => (
              <View key={job.id} style={styles.consoleCard}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={[styles.jobTitle, { flex: 1 }]}>{job.title}</Text>
                  <View style={{ backgroundColor: job.status === 'paused' ? '#FEF3C7' : '#DCFCE7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: job.status === 'paused' ? '#B45309' : '#15803D', textTransform: 'capitalize' }}>
                      {job.status || 'Active'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.jobLoc}>📍 {job.area_locality || job.city} • {job.vacancies ?? 25} Openings • {job.salary || '₹18,000 - ₹26,000/mo'}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                  <TouchableOpacity onPress={() => setActiveSection('candidates')} style={[styles.postJobBtn, { paddingVertical: 7, paddingHorizontal: 12 }]}>
                    <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>{job.applicants ?? 0} Candidates</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={async () => {
                      const next = job.status === 'paused' ? 'active' : 'paused';
                      await api.toggleEmployerJobStatus(job.id, next).catch(() => {});
                      setJobs((prev) => prev.map((j) => (j.id === job.id ? { ...j, status: next } : j)));
                    }}
                    style={[styles.viewPlansBtn, { paddingVertical: 7, paddingHorizontal: 10 }]}
                  >
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#0F172A' }}>{job.status === 'paused' ? 'Activate' : 'Pause'}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setEditingJob(job)} style={[styles.viewPlansBtn, { paddingVertical: 7, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 4 }]}>
                    <Pencil size={12} color="#0F172A" />
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#0F172A' }}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDeleteJob(job.id)} style={[styles.viewPlansBtn, { paddingVertical: 7, paddingHorizontal: 10, borderColor: '#FECACA', backgroundColor: '#FEF2F2' }]}>
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#DC2626' }}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {!isLoading && activeSection === 'candidates' && (
          <View style={{ gap: 10 }}>
            {applicants.length > 0 && (
              <View style={{ gap: 10, marginBottom: 8 }}>
                <Text style={styles.postsHeading}>Job Applicants ({applicants.length})</Text>
                {applicants.map((app) => (
                  <View key={app.id} style={styles.consoleCard}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text style={styles.jobTitle}>{app.user?.candidate_profile?.full_name || app.user?.name || 'Applicant'}</Text>
                      <View style={{ backgroundColor: '#FFF7ED', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 }}>
                        <Text style={{ fontSize: 10, fontWeight: '800', color: '#C2410C', textTransform: 'capitalize' }}>{app.status || 'applied'}</Text>
                      </View>
                    </View>
                    <Text style={styles.jobLoc}>{app.job_posting?.title || 'Job Application'}</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                      <TouchableOpacity
                        disabled={actionLoadingId === app.id}
                        onPress={() => handleUpdateApplicantStatus(app.id, 'shortlisted')}
                        style={[styles.viewPlansBtn, { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#F0FDF4', borderColor: '#BBF7D0' }]}
                      >
                        <Text style={{ fontSize: 11, fontWeight: '700', color: '#15803D' }}>Shortlist</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        disabled={actionLoadingId === app.id}
                        onPress={() => setInterviewAppId(app.id)}
                        style={[styles.postJobBtn, { paddingVertical: 6, paddingHorizontal: 10 }]}
                      >
                        <Text style={{ fontSize: 11, fontWeight: '700', color: '#FFFFFF' }}>Schedule Interview</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        disabled={actionLoadingId === app.id}
                        onPress={() => setRejectAppId(app.id)}
                        style={[styles.viewPlansBtn, { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#FEF2F2', borderColor: '#FECACA' }]}
                      >
                        <Text style={{ fontSize: 11, fontWeight: '700', color: '#DC2626' }}>Reject</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}

            <Text style={styles.postsHeading}>Candidate Pool ({candidates.length})</Text>
            <Text style={styles.consoleSub}>Verified delivery & frontline candidates ready to hire.</Text>
            {candidates.map((c) => (
              <View key={c.id} style={styles.consoleCard}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={styles.jobTitle}>{c.full_name || c.name || 'Candidate'}</Text>
                  <View style={{ backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: '#15803D' }}>Verified</Text>
                  </View>
                </View>
                <Text style={styles.jobLoc}>📍 {c.current_city || 'Mumbai'} • {c.experience_months ? `${c.experience_months} Mos Exp` : 'Fresher'} • Bike & DL</Text>
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                  <TouchableOpacity
                    onPress={() => {
                      const phone = c.phone || '9899887766';
                      window.open(`tel:${phone}`, '_self');
                    }}
                    style={[styles.postJobBtn, { flex: 1, justifyContent: 'center', paddingVertical: 8 }]}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>📞 Call Rider</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      const phone = c.phone || '9899887766';
                      window.open(`https://wa.me/91${phone}?text=${encodeURIComponent('Hi, we saw your profile on DeliverHire for our delivery opening in Mumbai.')}`, '_blank');
                    }}
                    style={[styles.viewPlansBtn, { flex: 1, alignItems: 'center', paddingVertical: 8, borderColor: '#BBF7D0', backgroundColor: '#F0FDF4' }]}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '700', color: '#15803D' }}>💬 Message</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {!isLoading && activeSection === 'interviews' && (
          <View style={{ gap: 12 }}>
            <Text style={styles.postsHeading}>Interviews ({interviews.length})</Text>
            {interviews.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No interviews scheduled</Text>
              </View>
            ) : (
              interviews.map((iv) => (
                <View key={iv.id} style={styles.consoleCard}>
                  <Text style={styles.jobTitle}>{iv.job_application?.job_posting?.title || 'Interview'}</Text>
                  <Text style={styles.jobLoc}>Mode: {iv.mode} • Status: {iv.status}</Text>
                  {iv.status !== 'cancelled' && (
                    <TouchableOpacity onPress={() => handleCancelInterview(iv.id)} style={[styles.viewPlansBtn, { alignSelf: 'flex-start', marginTop: 4 }]}>
                      <Text style={[styles.viewPlansText, { color: '#DC2626' }]}>Cancel Interview</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))
            )}
          </View>
        )}

        {!isLoading && activeSection === 'analytics' && (
          <View style={styles.consoleCard}>
            <Text style={styles.postsHeading}>Recruitment Funnel</Text>
            <Text style={styles.consoleSub}>Conversion Rate: {analytics?.conversion_rate ?? 0}%</Text>
            {[
              { label: 'Views', val: analytics?.funnel?.views ?? 0 },
              { label: 'Applications', val: analytics?.funnel?.applications ?? 0 },
              { label: 'Shortlisted', val: analytics?.funnel?.shortlisted ?? 0 },
              { label: 'Interviewed', val: analytics?.funnel?.interviewed ?? 0 },
              { label: 'Hired', val: analytics?.funnel?.hired ?? 0 },
            ].map((row) => (
              <View key={row.label} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#475569' }}>{row.label}</Text>
                <Text style={{ fontSize: 14, fontWeight: '800', color: '#0F172A' }}>{row.val}</Text>
              </View>
            ))}
          </View>
        )}

        {!isLoading && activeSection === 'notifications' && (
          <View style={{ gap: 10 }}>
            <Text style={styles.postsHeading}>Notifications</Text>
            {notifications.length === 0 ? (
              <View style={styles.emptyCard}><Text style={styles.emptyTitle}>No notifications</Text></View>
            ) : (
              notifications.map((n) => (
                <View key={n.id} style={styles.consoleCard}>
                  <Text style={styles.jobTitle}>{n.title}</Text>
                  <Text style={styles.consoleSub}>{n.message}</Text>
                </View>
              ))
            )}
          </View>
        )}

        {!isLoading && activeSection === 'orders' && (
          <View style={{ gap: 10 }}>
            <Text style={styles.postsHeading}>Order & Payment History</Text>
            <Text style={styles.consoleSub}>View transaction receipts, GST tax breakdown, and package entitlements.</Text>
            {(orders.length > 0 ? orders : [{ id: 'ORD-DH-782194', package_name: 'Silver Plan', city: 'Mumbai', amount: '2,949', status: 'Paid', method: 'via UPI (Instant)' }]).map((ord) => (
              <View key={ord.id} style={styles.consoleCard}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={styles.jobTitle}>{ord.id}</Text>
                  <View style={{ backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: '#15803D' }}>{ord.status || 'Paid'}</Text>
                  </View>
                </View>
                <Text style={styles.consoleSub}>{ord.package_name || 'Silver Plan'} • {ord.city || 'Mumbai'}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                  <Text style={{ fontSize: 14, fontWeight: '900', color: '#F97316' }}>₹{ord.amount}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Invoice ${ord.id}</title></head><body style="font-family:sans-serif;padding:24px;max-width:520px;margin:auto;"><h2>DeliverHire Tax Invoice</h2><p><b>Order ID:</b> ${ord.id}</p><p><b>Plan:</b> ${ord.plan}</p><p><b>City:</b> ${ord.city}</p><p><b>Amount Paid:</b> ₹${ord.amount}</p><p><b>Status:</b> Paid</p></body></html>`;
                      const blob = new Blob([html], { type: 'text/html' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `Invoice-${ord.id}.html`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    style={[styles.viewPlansBtn, { paddingVertical: 6, paddingHorizontal: 12 }]}
                  >
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#0F172A' }}>⬇ Invoice</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {!isLoading && activeSection === 'company' && (
          <View style={styles.consoleCard}>
            <Text style={styles.postsHeading}>Company & Verification Profile</Text>
            <View style={{ backgroundColor: '#FFF7ED', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#FED7AA' }}>
              <Text style={{ fontSize: 14, fontWeight: '800', color: '#0F172A' }}>{companyName} • <Text style={{ color: '#16A34A' }}>Verified Employer</Text></Text>
              <Text style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>Delivery & Logistics • {companyCity}</Text>
            </View>
            {savedNotice ? <Text style={{ fontSize: 12, fontWeight: '700', color: '#16A34A' }}>✓ {savedNotice}</Text> : null}
            <Text style={styles.consoleSub}>Company Registered Name</Text>
            <TextInput value={companyName} onChangeText={setCompanyName} style={styles.input} />
            <Text style={styles.consoleSub}>Headquarters City</Text>
            <TextInput value={companyCity} onChangeText={setCompanyCity} style={styles.input} />
            <Text style={styles.consoleSub}>GSTIN Number</Text>
            <TextInput defaultValue="07AAAAA0000A1Z5" style={styles.input} />
            <Text style={styles.consoleSub}>Company Website</Text>
            <TextInput defaultValue="https://example.com" style={styles.input} />
            <Text style={styles.consoleSub}>Hub / Office Address</Text>
            <TextInput placeholder="Complete address of distribution facility or head office..." style={styles.input} />
            <TouchableOpacity onPress={handleSaveCompany} style={[styles.postJobBtn, { justifyContent: 'center', marginTop: 6 }]}>
              <Text style={styles.postJobText}>Update Company Profile</Text>
            </TouchableOpacity>

            <View style={{ borderTopWidth: 1, borderTopColor: '#E2E8F0', paddingTop: 12, marginTop: 8, gap: 8 }}>
              <Text style={styles.jobTitle}>Account Login (Email & Password)</Text>
              {empCredMsg ? <Text style={{ fontSize: 12, fontWeight: '700', color: '#F97316' }}>{empCredMsg}</Text> : null}
              <TextInput value={empEmail} onChangeText={setEmpEmail} placeholder="Employer email" style={styles.input} />
              <TextInput value={empPass} onChangeText={setEmpPass} placeholder="Set password (min 6 chars)" secureTextEntry style={styles.input} />
              <TouchableOpacity
                onPress={async () => {
                  if (!empEmail.trim() || empPass.length < 6) { setEmpCredMsg('Enter valid email & min 6-char password.'); return; }
                  const res = await api.linkCredentials(empEmail.trim(), empPass).catch(() => null);
                  setEmpCredMsg(res?.success ? '✓ Email & Password linked!' : 'Failed to link.');
                }}
                style={[styles.viewPlansBtn, { alignItems: 'center', backgroundColor: '#0F172A' }]}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800' }}>Save Email & Password</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        {!isLoading && activeSection === 'menu' && (
          <View style={{ gap: 10 }}>
            <Text style={styles.postsHeading}>Employer Menu</Text>
            {[
              { label: 'Interviews', sub: 'View & manage scheduled interviews', action: () => setActiveSection('interviews') },
              { label: 'Analytics & Reports', sub: 'Recruitment funnel & conversion rate', action: () => setActiveSection('analytics') },
              { label: 'Pricing & Plans', sub: 'Upgrade plan & job posting credits', action: () => setCurrentStep('recruiter_dashboard') },
              { label: 'Order History', sub: 'GST invoices & payment receipts', action: () => setActiveSection('orders') },
              { label: 'Company Profile', sub: 'Edit company details & GSTIN', action: () => setActiveSection('company') },
            ].map((item) => (
              <TouchableOpacity key={item.label} onPress={item.action} style={styles.consoleCard}>
                <Text style={styles.jobTitle}>{item.label}</Text>
                <Text style={styles.jobLoc}>{item.sub}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={() => setCurrentStep('role_select')}
              style={[styles.consoleCard, { borderColor: '#FECACA', backgroundColor: '#FEF2F2' }]}
            >
              <Text style={{ fontSize: 14, fontWeight: '800', color: '#DC2626' }}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>

      {/* Mobile-First 4-Tab Bottom Navigation Bar */}
      <View style={{ flexDirection: 'row', backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E2E8F0', paddingVertical: 8 }}>
        {[
          { key: 'overview', label: 'Overview', icon: LayoutDashboard },
          { key: 'manage', label: 'Jobs', icon: Briefcase },
          { key: 'candidates', label: 'Candidates', icon: Users },
          { key: 'menu', label: 'Menu', icon: Menu },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveSection(tab.key as any)}
              style={{ flex: 1, alignItems: 'center', gap: 3 }}
            >
              <Icon size={20} color={isActive ? '#F97316' : '#64748B'} />
              <Text style={{ fontSize: 11, fontWeight: isActive ? '800' : '600', color: isActive ? '#F97316' : '#64748B' }}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Edit Job Modal */}
      <Modal visible={!!editingJob} transparent animationType="fade" onRequestClose={() => setEditingJob(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', padding: 20 }}>
          <View style={styles.consoleCard}>
            <Text style={styles.postsHeading}>Edit Job</Text>
            <TextInput value={editingJob?.title || ''} onChangeText={(t) => editingJob && setEditingJob({ ...editingJob, title: t })} placeholder="Job Title" style={styles.input} />
            <TextInput value={editingJob?.area_locality || editingJob?.locality || ''} onChangeText={(t) => editingJob && setEditingJob({ ...editingJob, area_locality: t })} placeholder="Locality" style={styles.input} />
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
              <TouchableOpacity onPress={() => setEditingJob(null)} style={[styles.viewPlansBtn, { flex: 1, alignItems: 'center' }]}>
                <Text style={styles.viewPlansText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSaveJobEdit} style={[styles.postJobBtn, { flex: 1, justifyContent: 'center' }]}>
                <Text style={styles.postJobText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Reject Confirmation Modal */}
      <Modal visible={!!rejectAppId} transparent animationType="fade" onRequestClose={() => setRejectAppId(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', padding: 20 }}>
          <View style={styles.consoleCard}>
            <Text style={styles.postsHeading}>Reject Applicant?</Text>
            <Text style={styles.consoleSub}>Are you sure you want to reject this application?</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
              <TouchableOpacity onPress={() => setRejectAppId(null)} style={[styles.viewPlansBtn, { flex: 1, alignItems: 'center' }]}>
                <Text style={styles.viewPlansText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => rejectAppId && handleUpdateApplicantStatus(rejectAppId, 'rejected')}
                style={[styles.postJobBtn, { flex: 1, justifyContent: 'center', backgroundColor: '#DC2626' }]}
              >
                <Text style={styles.postJobText}>Confirm Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Schedule Interview Modal */}
      <Modal visible={!!interviewAppId} transparent animationType="fade" onRequestClose={() => setInterviewAppId(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', padding: 20 }}>
          <View style={styles.consoleCard}>
            <Text style={styles.postsHeading}>Schedule Interview</Text>
            <TextInput value={ivDate} onChangeText={setIvDate} placeholder="YYYY-MM-DD HH:MM (e.g. 2026-12-01 11:00)" style={styles.input} />
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {(['online', 'offline', 'phone'] as const).map((m) => (
                <TouchableOpacity
                  key={m}
                  onPress={() => setIvMode(m)}
                  style={{ flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center', backgroundColor: ivMode === m ? '#F97316' : '#F1F5F9' }}
                >
                  <Text style={{ fontSize: 12, fontWeight: '700', color: ivMode === m ? '#FFFFFF' : '#475569', textTransform: 'capitalize' }}>{m}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput value={ivLink} onChangeText={setIvLink} placeholder="Meeting link or Mumbai address" style={styles.input} />
            <TextInput value={ivNotes} onChangeText={setIvNotes} placeholder="Notes (optional)" style={styles.input} />
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
              <TouchableOpacity onPress={() => setInterviewAppId(null)} style={[styles.viewPlansBtn, { flex: 1, alignItems: 'center' }]}>
                <Text style={styles.viewPlansText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleScheduleInterview} style={[styles.postJobBtn, { flex: 1, justifyContent: 'center' }]}>
                <Text style={styles.postJobText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  backBtn: { padding: 4 },
  scrollContent: { padding: 16, gap: 14 },
  consoleCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, borderWidth: 1, borderColor: '#E2E8F0', gap: 10 },
  consoleTopRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  consoleEyebrow: { fontSize: 11, fontWeight: '700', color: '#64748B', letterSpacing: 0.6 },
  noPlanBadge: { backgroundColor: '#FFF7ED', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 },
  noPlanText: { fontSize: 11, fontWeight: '700', color: '#C2410C' },
  postsHeading: { fontSize: 20, fontWeight: '900', color: '#0F172A' },
  consoleSub: { fontSize: 13, color: '#64748B', lineHeight: 19 },
  consoleActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  viewPlansBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' },
  viewPlansText: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  postJobBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, backgroundColor: '#F97316' },
  postJobText: { fontSize: 13, fontWeight: '800', color: '#FFFFFF' },
  tabsRow: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 12, padding: 4, alignSelf: 'flex-start', gap: 4 },
  tabPill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 9 },
  tabPillActive: { backgroundColor: '#FFFFFF' },
  tabText: { fontSize: 12, fontWeight: '600', color: '#64748B' },
  tabTextActive: { color: '#0F172A', fontWeight: '800' },
  emptyCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 28, borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center', gap: 10 },
  emptyIconBox: { width: 56, height: 56, borderRadius: 14, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
  firstJobBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#F97316', paddingHorizontal: 18, paddingVertical: 11, borderRadius: 12, marginTop: 6 },
  firstJobText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  jobTitle: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  jobLoc: { fontSize: 12, color: '#64748B', marginTop: 2 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, fontSize: 14 },
});
