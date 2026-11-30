import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { CheckCheck, Phone, MessageCircle, Building2, MapPin, ChevronRight } from 'lucide-react';

export const AppliesScreen: React.FC = () => {
  const { appliedJobIds, jobs, callHr, chatWhatsapp, setSelectedJob, setCurrentTab } = useApp();
  const [liveApps, setLiveApps] = useState<any[]>([]);

  useEffect(() => {
    api.getCandidateApplications()
      .then((res) => { if (res?.applications) setLiveApps(res.applications); })
      .catch(() => {});
  }, []);

  const appliedJobs = liveApps.length > 0
    ? liveApps.map((a: any) => a.job_posting || a).filter(Boolean)
    : jobs.filter((j) => appliedJobIds.includes(j.id));

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>Contacted Jobs ({appliedJobs.length})</Text>
          <Text style={styles.subtitle}>Direct contacts and applications made to recruiters</Text>
        </View>

        {appliedJobs.length === 0 ? (
          <View style={styles.emptyBox}>
            <CheckCheck size={48} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No applications yet</Text>
            <Text style={styles.emptySub}>Call or chat with HR on any job to track here.</Text>
            <TouchableOpacity style={styles.browseBtn} onPress={() => setCurrentTab('jobs')}>
              <Text style={styles.browseBtnText}>Explore Jobs</Text>
            </TouchableOpacity>
          </View>
        ) : (
          appliedJobs.map((job) => (
            <View key={job.id} style={styles.card}>
              <View style={styles.topRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.jobTitle}>{job.title}</Text>
                  <Text style={styles.companyName}>{job.company}</Text>
                </View>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>Call Connected</Text>
                </View>
              </View>

              <Text style={styles.salary}>{job.salary}</Text>

              <View style={styles.infoRow}>
                <MapPin size={13} color="#64748B" />
                <Text style={styles.infoText}>{job.location}</Text>
              </View>

              <View style={styles.btnRow}>
                <TouchableOpacity
                  style={styles.chatBtn}
                  onPress={() => chatWhatsapp(job)}
                  activeOpacity={0.8}
                >
                  <MessageCircle size={15} color="#16A34A" />
                  <Text style={styles.chatText}>Chat</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.callBtn}
                  onPress={() => callHr(job)}
                  activeOpacity={0.85}
                >
                  <Phone size={15} color="#0F172A" />
                  <Text style={styles.callText}>Call Again</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.detailsBtn}
                  onPress={() => setSelectedJob(job)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.detailsBtnText}>Details</Text>
                  <ChevronRight size={14} color="#EA580C" strokeWidth={2.5} />
                </TouchableOpacity>
              </View>
            </View>
          ))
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
  content: {
    padding: 16,
    paddingBottom: 80,
  },
  headerInfo: {
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
  browseBtn: {
    backgroundColor: '#F97316',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 18,
  },
  browseBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  companyName: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#DCFCE7',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  statusText: {
    color: '#15803D',
    fontSize: 10,
    fontWeight: '700',
  },
  salary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
    marginTop: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 12,
    color: '#475569',
    flex: 1,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 10,
  },
  chatBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  chatText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  callBtn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F97316',
  },
  callText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#FED7AA',
    backgroundColor: '#FFF7ED',
    minHeight: 38,
  },
  detailsBtnText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#EA580C',
  },
});

