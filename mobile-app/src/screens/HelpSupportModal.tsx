import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
} from 'react-native';
import {
  Home,
  MessageSquare,
  FileText,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
} from 'lucide-react';
import { Logo } from '../components/Logo';

interface HelpSupportModalProps {
  visible: boolean;
  onClose: () => void;
  defaultPhone?: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

const ARTICLES = [
  {
    title: 'Purchase a Plan',
    body: 'Go to Recruiter Dashboard → Select 1, 2, 3 or 4+ job postings → Choose Basic, Silver, or Gold → Complete payment via UPI, Card, or NetBanking.',
  },
];

const FAQS = [
  {
    q: 'Connect with Sales Team',
    a: 'For bulk hiring (4+ jobs) or custom Mumbai enterprise plans, call +91-98765-43210 or submit your query in Conversation.',
  },
  {
    q: 'How to post new job ?',
    a: 'Tap "Post a job →" at the top of your Employer Dashboard, fill in job title, salary, and Mumbai locality, and publish in 60 seconds.',
  },
  {
    q: 'Verification Process',
    a: 'Company verification takes under 15 minutes. Keep your GST or Shop Act / PAN details ready in Company Profile.',
  },
];

const API_BASE = 'https://deliverhr-api.onrender.com/api/v1';

const getSmartReply = (query: string): string => {
  const q = query.toLowerCase();
  if (q.includes('plan') || q.includes('price') || q.includes('pricing') || q.includes('gst') || q.includes('invoice')) {
    return 'You can choose Starter, Silver, or Gold hiring plans from the Employer Dashboard. All prices exclude 18% GST, and downloadable tax invoices are available in Order & Payment History.';
  }
  if (q.includes('otp') || q.includes('login') || q.includes('register') || q.includes('account')) {
    return 'Enter your 10-digit mobile number and verify with the 6-digit OTP (use 123456 in demo mode). New users will complete their basic profile before accessing the dashboard.';
  }
  if (q.includes('post') || q.includes('hire') || q.includes('job') || q.includes('salary')) {
    return 'To post a job, open the Employer Dashboard -> tap "Post a Job", enter the role, city, vacancies, and monthly salary range, then publish. Verified candidates can call or message you directly.';
  }
  if (q.includes('resume') || q.includes('cv') || q.includes('profile')) {
    return 'Go to My Profile -> tap "Upload Resume" to attach your PDF/DOC resume, or tap "Edit" on About Me to update your name, age, education, and city.';
  }
  if (q.includes('call') || q.includes('whatsapp') || q.includes('contact') || q.includes('support')) {
    return 'You can tap "Call HR" or "Chat on WhatsApp" directly on any job card. For billing or account help, call our support team at 08047360560.';
  }
  return `Thanks for asking about "${query}"! Our support team has logged your query. You can also call us directly at 08047360560 for instant assistance.`;
};

export const HelpSupportModal: React.FC<HelpSupportModalProps> = ({
  visible,
  onClose,
  defaultPhone = '',
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'conversation' | 'kb'>('conversation');
  const [phone, setPhone] = useState(defaultPhone);
  const [phoneSubmitted, setPhoneSubmitted] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Welcome to DeliverHire Support! How can we help you today?',
      time: 'Just now',
    },
  ]);

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const saveEnquiryToBackend = async (topic: string) => {
    try {
      await fetch(`${API_BASE}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: 'Mobile App User',
          phone: phone || '9999999999',
          city: 'Mumbai',
          message: topic,
          source: 'mobile_help_support',
        }),
      });
    } catch {
      // Offline / demo fallback
    }
  };

  const handlePhoneSubmit = () => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) return;
    setPhoneSubmitted(true);
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: 'user', text: `+91 ${cleaned}`, time: nowTime() },
      {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: 'May I know where we can help you?',
        time: nowTime(),
      },
    ]);
  };

  const handleQuickOption = (option: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: 'user', text: option, time: nowTime() },
      {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: getSmartReply(option),
        time: nowTime(),
      },
    ]);
    saveEnquiryToBackend(option);
  };

  const handleSendText = () => {
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatInput('');
    handleQuickOption(text);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={onClose} style={styles.iconBtn}>
              <ChevronLeft size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={styles.logoBadge}>
              <Logo size="sm" />
            </View>
            <Text style={styles.headerTitle}>
              {activeTab === 'home'
                ? 'DeliverHire Support'
                : activeTab === 'kb'
                  ? 'Knowledge Base'
                  : 'DeliverHire Assistant'}
            </Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.iconBtn}>
            <X size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Body */}
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          {activeTab === 'home' && (
            <View style={{ gap: 16 }}>
              <View style={styles.heroBanner}>
                <Text style={styles.heroTitle}>Chat with us</Text>
                <Text style={styles.heroSub}>We typically reply within a few minutes</Text>
              </View>

              <TouchableOpacity
                style={styles.card}
                onPress={() => setActiveTab('conversation')}
                activeOpacity={0.8}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Logo size="sm" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>DeliverHire Support</Text>
                    <Text style={styles.cardSub} numberOfLines={1}>
                      May I know where we can help you?
                    </Text>
                  </View>
                  <ChevronRight size={18} color="#F97316" />
                </View>
              </TouchableOpacity>

              <View style={styles.card}>
                <Text style={styles.sectionHeading}>Articles</Text>
                {ARTICLES.map((art) => (
                  <TouchableOpacity
                    key={art.title}
                    style={styles.listRow}
                    onPress={() => setActiveTab('kb')}
                  >
                    <Text style={styles.listRowText}>{art.title}</Text>
                    <ChevronRight size={16} color="#64748B" />
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.card}>
                <Text style={styles.sectionHeading}>FAQs</Text>
                {FAQS.map((faq) => (
                  <TouchableOpacity
                    key={faq.q}
                    style={styles.listRow}
                    onPress={() => {
                      setExpandedItem(faq.q);
                      setActiveTab('kb');
                    }}
                  >
                    <Text style={styles.listRowText}>{faq.q}</Text>
                    <ChevronRight size={16} color="#64748B" />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {activeTab === 'conversation' && (
            <View style={{ gap: 12 }}>
              {/* Welcome Card */}
              <View style={styles.welcomeCard}>
                <Logo size="md" />
                <Text style={styles.welcomeTitle}>Welcome to DeliverHire!</Text>
                <Text style={styles.welcomeSub}>Mumbai's Verified Hiring Assistant</Text>
              </View>

              {/* Chat Bubbles */}
              {messages.map((msg) => (
                <View
                  key={msg.id}
                  style={[
                    styles.bubble,
                    msg.sender === 'user' ? styles.userBubble : styles.botBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.bubbleText,
                      msg.sender === 'user' ? { color: '#FFFFFF' } : { color: '#0F172A' },
                    ]}
                  >
                    {msg.text}
                  </Text>
                  <Text
                    style={[
                      styles.bubbleTime,
                      msg.sender === 'user' ? { color: '#FFEDD5' } : { color: '#94A3B8' },
                    ]}
                  >
                    {msg.time}
                  </Text>
                </View>
              ))}

              {/* Phone Input Card */}
              {!phoneSubmitted ? (
                <View style={styles.botBubble}>
                  <Text style={styles.phonePrompt}>What's your registered phone number?</Text>
                  <View style={styles.phoneInputRow}>
                    <Text style={styles.countryCode}>🇮🇳 +91</Text>
                    <TextInput
                      style={styles.phoneInput}
                      value={phone}
                      onChangeText={setPhone}
                      placeholder="Enter 10-digit number"
                      keyboardType="phone-pad"
                      maxLength={10}
                    />
                  </View>
                  <TouchableOpacity onPress={handlePhoneSubmit} style={styles.submitPhoneBtn}>
                    <Text style={styles.submitPhoneText}>Submit ›</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                /* Quick Reply Chips */
                <View style={{ alignItems: 'flex-end', gap: 8, marginTop: 4 }}>
                  {[
                    'Are you searching for Job?',
                    'Want to give new job post.',
                    'Issue with my existing job post.',
                  ].map((opt) => (
                    <TouchableOpacity
                      key={opt}
                      onPress={() => handleQuickOption(opt)}
                      style={styles.quickChip}
                    >
                      <Text style={styles.quickChipText}>{opt}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          )}

          {activeTab === 'kb' && (
            <View style={{ gap: 16 }}>
              <View style={styles.card}>
                <Text style={styles.sectionHeading}>Articles</Text>
                {ARTICLES.map((art) => (
                  <View key={art.title}>
                    <TouchableOpacity
                      style={styles.listRow}
                      onPress={() =>
                        setExpandedItem(expandedItem === art.title ? null : art.title)
                      }
                    >
                      <Text style={styles.listRowText}>{art.title}</Text>
                      <ChevronRight size={16} color="#64748B" />
                    </TouchableOpacity>
                    {expandedItem === art.title && (
                      <Text style={styles.expandedAnswer}>{art.body}</Text>
                    )}
                  </View>
                ))}
              </View>

              <View style={styles.card}>
                <Text style={styles.sectionHeading}>FAQs</Text>
                {FAQS.map((faq) => (
                  <View key={faq.q}>
                    <TouchableOpacity
                      style={styles.listRow}
                      onPress={() => setExpandedItem(expandedItem === faq.q ? null : faq.q)}
                    >
                      <Text style={styles.listRowText}>{faq.q}</Text>
                      <ChevronRight size={16} color="#64748B" />
                    </TouchableOpacity>
                    {expandedItem === faq.q && (
                      <Text style={styles.expandedAnswer}>{faq.a}</Text>
                    )}
                  </View>
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Chat Input Bar (after phone submit) */}
        {phoneSubmitted && (
          <View style={styles.inputBar}>
            <TextInput
              style={styles.textInput}
              value={chatInput}
              onChangeText={setChatInput}
              placeholder="Type your question..."
            />
            <TouchableOpacity onPress={handleSendText} style={styles.sendBtn}>
              <Send size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', maxWidth: 480, width: '100%', alignSelf: 'center' },
  header: {
    backgroundColor: '#F97316',
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    padding: 4,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  iconBtn: { padding: 4 },
  body: { flex: 1 },
  bodyContent: { padding: 16, paddingBottom: 28 },
  heroBanner: {
    backgroundColor: '#F97316',
    borderRadius: 16,
    padding: 18,
  },
  heroTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  heroSub: { color: '#FFEDD5', fontSize: 13, marginTop: 4 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  cardSub: { fontSize: 13, color: '#64748B', marginTop: 2 },
  sectionHeading: { fontSize: 15, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
  listRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  listRowText: { fontSize: 14, color: '#1E293B', fontWeight: '500' },
  expandedAnswer: { fontSize: 13, color: '#475569', paddingBottom: 10, lineHeight: 19 },
  welcomeCard: {
    backgroundColor: '#FFF7ED',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  welcomeTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A', marginTop: 10 },
  welcomeSub: { fontSize: 12, color: '#9A3412', marginTop: 2, fontWeight: '600' },
  bubble: { maxWidth: '85%', borderRadius: 14, padding: 12 },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    width: '90%',
  },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#F97316' },
  bubbleText: { fontSize: 14, lineHeight: 20 },
  bubbleTime: { fontSize: 10, marginTop: 4, textAlign: 'right' },
  phonePrompt: { fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 10 },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
  },
  countryCode: { fontSize: 14, fontWeight: '600', color: '#0F172A' },
  phoneInput: { flex: 1, minWidth: 160, height: 42, fontSize: 15, paddingHorizontal: 10, color: '#0F172A' },
  submitPhoneBtn: { alignSelf: 'flex-end', marginTop: 10 },
  submitPhoneText: { color: '#F97316', fontWeight: '800', fontSize: 14 },
  quickChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F97316',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  quickChipText: { color: '#EA580C', fontSize: 13, fontWeight: '600' },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    gap: 8,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: '#F97316',
    borderRadius: 999,
    padding: 10,
  },
  bottomTabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 3 },
  tabLabel: { fontSize: 11, color: '#64748B', fontWeight: '600' },
  tabLabelActive: { color: '#F97316', fontWeight: '800' },
});

