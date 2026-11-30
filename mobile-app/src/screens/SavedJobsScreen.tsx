import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Heart, Phone, MessageCircle, MapPin, ChevronRight } from 'lucide-react';

export const SavedJobsScreen: React.FC = () => {
  const { savedJobIds, jobs, callHr, chatWhatsapp, setSelectedJob, setCurrentTab } = useApp();
  const [liveSaved, setLiveSaved] = useState<any[]>([]);

  useEffect(() => {
    api.getCandidateSavedJobs()
      .then((res) => { if (res?.saved_jobs) setLiveSaved(res.saved_jobs); })
      .catch(() => { });
  }, []);

  const savedJobs = liveSaved.length > 0
    ? liveSaved.map((s: any) => s.job_posting || s).filter(Boolean)
    : jobs.filter((j) => savedJobIds.includes(j.id));

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>Saved Jobs ({savedJobs.length})</Text>
          <Text style={styles.subtitle}>Jobs bookmarked for easy reference</Text>
        </View>

        {savedJobs.length === 0 ? (
          <View style={styles.emptyBox}>
            <Heart size={48} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No saved jobs yet</Text>
            <Text style={styles.emptySub}>Tap the share / bookmark button on job cards to save them.</Text>
            <TouchableOpacity style={styles.browseBtn} onPress={() => setCurrentTab('jobs')}>
              <Text style={styles.browseBtnText}>Explore Jobs</Text>
            </TouchableOpacity>
          </View>
        ) : (
          savedJobs.map((job) => (
            <View key={job.id} style={styles.card}>
              <Text style={styles.jobTitle}>{job.title}</Text>
              <Text style={styles.companyName}>{job.company}</Text>
              <Text style={styles.salary}>{job.salary}</Text>
              <View style={styles.infoRow}>
                <MapPin size={13} color="#64748B" />
                <Text style={styles.infoText}>{job.location}</Text>
              </View>
              <View style={styles.btnRow}>
                <TouchableOpacity style={styles.chatBtn} onPress={() => chatWhatsapp(job)}>
                  <MessageCircle size={15} color="#16A34A" />
                  <Text style={styles.chatText}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.callBtn} onPress={() => callHr(job)}>
                  <Phone size={15} color="#0F172A" />
                  <Text style={styles.callText}>Call HR</Text>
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
    color: '#0F172A',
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
  salary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
    marginTop: 4,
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
    color: '#0F172A',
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

