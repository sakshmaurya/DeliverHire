import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal
} from 'react-native';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Target, ChevronDown, Check, X } from 'lucide-react';

const CITIES_LIST = [
  'New Delhi',
  'Noida',
  'Gurugram',
  'Faridabad',
  'Ghaziabad',
  'Gautam Buddha Nagar',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
];

const LOCALITIES_DATA: Record<string, string[]> = {
  'New Delhi': [
    'A-Block Ashok Nagar, New Delhi',
    'Connaught Place, Central Delhi',
    'Laxmi Nagar, East Delhi',
    'Karol Bagh, Central Delhi',
    'Pusa Institute, New Delhi',
    'Janakpuri, West Delhi',
    'Rohini, North Delhi',
    'Saket, South Delhi',
  ],
  'Noida': [
    'Sector 62, Noida',
    'Sector 18, Noida',
    'Sector 15, Noida',
    'Sector 137, Noida',
    'Sector 63, Noida',
  ],
  'Gurugram': [
    'Cyber City, Gurugram',
    'Sector 29, Gurugram',
    'Sohna Road, Gurugram',
    'Golf Course Road, Gurugram',
    'Udyog Vihar, Gurugram',
  ],
  'Faridabad': [
    'Sector 15, Faridabad',
    'NIT Faridabad',
    'Badarpur Border, Faridabad',
  ],
  'Ghaziabad': [
    'Indirapuram, Ghaziabad',
    'Vaishali, Ghaziabad',
    'Raj Nagar Extension, Ghaziabad',
  ],
  'Gautam Buddha Nagar': [
    'Greater Noida West',
    'Pari Chowk, Greater Noida',
    'Knowledge Park, Greater Noida',
  ],
};

export const SelectLocalityScreen: React.FC = () => {
  const { locality, setLocality, selectedState, setSelectedState, setCurrentStep } = useApp();

  const [selectedCity, setSelectedCity] = useState(selectedState || 'New Delhi');
  const [selectedLocalArea, setSelectedLocalArea] = useState(
    locality || 'A-Block Ashok Nagar, New Delhi'
  );

  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isLocalityDropdownOpen, setIsLocalityDropdownOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsLocating(false);
          setSelectedCity('New Delhi');
          setSelectedLocalArea('A-Block Ashok Nagar, New Delhi');
        },
        () => {
          setIsLocating(false);
          setSelectedCity('New Delhi');
          setSelectedLocalArea('A-Block Ashok Nagar, New Delhi');
        },
        { timeout: 4000 }
      );
    } else {
      setIsLocating(false);
      setSelectedCity('New Delhi');
      setSelectedLocalArea('A-Block Ashok Nagar, New Delhi');
    }
  };

  const handleContinue = () => {
    setSelectedState(selectedCity);
    setLocality(selectedLocalArea);
    setCurrentStep('main');
  };

  const availableLocalities =
    LOCALITIES_DATA[selectedCity] || [
      `${selectedCity} Main Market`,
      `${selectedCity} Sector 1`,
      `${selectedCity} Central`,
    ];

  return (
    <View style={styles.container}>
      {/* Top Header with Back Arrow (Image 8) */}
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={() => setCurrentStep('main')} style={styles.backBtn}>
          <ArrowLeft size={24} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title & Subtitle */}
        <Text style={styles.title}>Select locality</Text>
        <Text style={styles.subtitle}>Get recommendations for jobs near you</Text>

        {/* Use My Current Location CTA with Compass Icon */}
        <TouchableOpacity
          style={styles.currentLocationRow}
          onPress={handleUseCurrentLocation}
          activeOpacity={0.7}
        >
          <Target size={18} color="#F97316" strokeWidth={2.5} />
          <Text style={styles.currentLocationText}>
            {isLocating ? 'Detecting current location...' : 'Use my current location'}
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Field 1: Select City */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldHeading}>Select city</Text>

          <TouchableOpacity
            style={styles.notchedBox}
            onPress={() => setIsCityDropdownOpen(true)}
            activeOpacity={0.8}
          >
            <View style={styles.floatingBadge}>
              <Text style={styles.floatingBadgeText}>Select city area</Text>
            </View>
            <Text style={styles.boxValue}>{selectedCity}</Text>
            <ChevronDown size={20} color="#475569" />
          </TouchableOpacity>
        </View>

        {/* Field 2: Select Locality */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldHeading}>Select locality</Text>

          <TouchableOpacity
            style={styles.notchedBox}
            onPress={() => setIsLocalityDropdownOpen(true)}
            activeOpacity={0.8}
          >
            <View style={styles.floatingBadge}>
              <Text style={styles.floatingBadgeText}>Select local area</Text>
            </View>
            <Text style={styles.boxValue} numberOfLines={1}>
              {selectedLocalArea}
            </Text>
            <ChevronDown size={20} color="#475569" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Action Area */}
      <View style={styles.bottomArea}>
        {/* Continue Button (Golden Yellow) */}
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>

        {/* Change State Link */}
        <TouchableOpacity
          style={styles.changeStateBtn}
          onPress={() => setCurrentStep('state_select')}
          activeOpacity={0.7}
        >
          <Text style={styles.changeStateText}>Change State</Text>
        </TouchableOpacity>
      </View>

      {/* City Dropdown Modal */}
      <Modal visible={isCityDropdownOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.dropdownCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select City</Text>
              <TouchableOpacity onPress={() => setIsCityDropdownOpen(false)}>
                <X size={22} color="#64748B" />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 380 }}>
              {CITIES_LIST.map((city) => (
                <TouchableOpacity
                  key={city}
                  style={[
                    styles.dropdownItem,
                    selectedCity === city ? styles.dropdownItemActive : null,
                  ]}
                  onPress={() => {
                    setSelectedCity(city);
                    const defaultLoc = LOCALITIES_DATA[city]?.[0] || `${city} Central`;
                    setSelectedLocalArea(defaultLoc);
                    setIsCityDropdownOpen(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.dropdownItemText,
                      selectedCity === city ? styles.dropdownItemTextActive : null,
                    ]}
                  >
                    {city}
                  </Text>
                  {selectedCity === city && <Check size={18} color="#F97316" strokeWidth={2.5} />}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Locality Dropdown Modal */}
      <Modal visible={isLocalityDropdownOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.dropdownCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Locality in {selectedCity}</Text>
              <TouchableOpacity onPress={() => setIsLocalityDropdownOpen(false)}>
                <X size={22} color="#64748B" />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 380 }}>
              {availableLocalities.map((loc) => (
                <TouchableOpacity
                  key={loc}
                  style={[
                    styles.dropdownItem,
                    selectedLocalArea === loc ? styles.dropdownItemActive : null,
                  ]}
                  onPress={() => {
                    setSelectedLocalArea(loc);
                    setIsLocalityDropdownOpen(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.dropdownItemText,
                      selectedLocalArea === loc ? styles.dropdownItemTextActive : null,
                    ]}
                  >
                    {loc}
                  </Text>
                  {selectedLocalArea === loc && (
                    <Check size={18} color="#F97316" strokeWidth={2.5} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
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
    justifyContent: 'space-between',
  },
  topHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  backBtn: {
    padding: 6,
    alignSelf: 'flex-start',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 24,
  },
  currentLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    marginBottom: 16,
  },
  currentLocationText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginBottom: 28,
  },
  fieldBlock: {
    marginBottom: 26,
  },
  fieldHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  notchedBox: {
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  floatingBadge: {
    position: 'absolute',
    top: -9,
    left: 14,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 6,
  },
  floatingBadgeText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },
  boxValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    flex: 1,
    marginRight: 10,
  },
  bottomArea: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 16,
  },
  continueBtn: {
    backgroundColor: '#F97316',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 2,
  },
  continueBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000000',
  },
  changeStateBtn: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  changeStateText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F97316',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '100%',
  },
  dropdownCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    width: '100%',
    maxWidth: 440,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  dropdownItemActive: {
    backgroundColor: '#FFF7ED',
    borderRadius: 8,
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '500',
  },
  dropdownItemTextActive: {
    color: '#F97316',
    fontWeight: '700',
  },
});
