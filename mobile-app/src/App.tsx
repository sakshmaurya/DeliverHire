import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useApp } from './context/AppContext';
import { SplashScreen } from './screens/SplashScreen';
import { NotificationModal } from './screens/NotificationModal';
import { StateSelectionScreen } from './screens/StateSelectionScreen';
import { SelectLocalityScreen } from './screens/SelectLocalityScreen';
import { OtpLoginScreen } from './screens/OtpLoginScreen';
import { VerifyOtpScreen } from './screens/VerifyOtpScreen';
import { RoleSelectionScreen } from './screens/RoleSelectionScreen';
import { OnboardingProfileScreen } from './screens/OnboardingProfileScreen';
import { RecruiterDashboardScreen } from './screens/RecruiterDashboardScreen';
import { EmployerFullDashboardScreen } from './screens/EmployerFullDashboardScreen';
import { PostJobScreen } from './screens/PostJobScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { JobsFeedScreen } from './screens/JobsFeedScreen';
import { AppliesScreen } from './screens/AppliesScreen';
import { SavedJobsScreen } from './screens/SavedJobsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { MenuScreen } from './screens/MenuScreen';
import { JobDetailScreen } from './screens/JobDetailScreen';
import { BottomNavBar } from './components/BottomNavBar';

export const App: React.FC = () => {
  const { currentStep, currentTab, selectedJob, roleLookingFor } = useApp();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* 1. Onboarding Step 1: Splash Screen */}
      {currentStep === 'splash' && <SplashScreen />}

      {/* 2. Onboarding Step 2: Notification Permission Dialog */}
      {currentStep === 'notification_prompt' && <NotificationModal />}

      {/* 3. Onboarding Step 3: State Selection */}
      {currentStep === 'state_select' && <StateSelectionScreen />}

      {/* 3b. Select Locality / City Screen */}
      {currentStep === 'select_locality' && <SelectLocalityScreen />}

      {/* 4. Onboarding Step 4: Login with OTP */}
      {currentStep === 'otp_login' && <OtpLoginScreen />}

      {/* 4b. Onboarding Step 4b: Verify OTP */}
      {currentStep === 'otp_verify' && <VerifyOtpScreen />}

      {/* 5. Onboarding Step 5: Choose what are you looking for */}
      {currentStep === 'role_select' && <RoleSelectionScreen />}

      {/* 5b. Onboarding Step 5b: Profile Registration for First Time Candidate Only */}
      {currentStep === 'onboarding_profile' && roleLookingFor === 'hire' && <RecruiterDashboardScreen />}
      {currentStep === 'onboarding_profile' && roleLookingFor !== 'hire' && <OnboardingProfileScreen />}

      {/* 5c. Recruiter / Employer Pricing & Plans ("I want to hire") */}
      {currentStep === 'recruiter_dashboard' && <RecruiterDashboardScreen />}

      {/* 5c-2. Full Website-style Employer Dashboard */}
      {currentStep === 'employer_full_dashboard' && <EmployerFullDashboardScreen />}

      {/* 5d. Post a Job Screen (2-Step Form) */}
      {currentStep === 'post_job' && <PostJobScreen />}

      {/* 5e. Notifications Page */}
      {currentStep === 'notifications' && <NotificationsScreen />}

      {/* 6. Main App Screens (Strict Role Separation: Employer never sees Job Seeker feed) */}
      {currentStep === 'main' && roleLookingFor === 'hire' && <RecruiterDashboardScreen />}
      {currentStep === 'main' && roleLookingFor !== 'hire' && (
        <View style={styles.mainWrapper}>
          {currentTab === 'jobs' && <JobsFeedScreen />}
          {currentTab === 'applies' && <AppliesScreen />}
          {currentTab === 'saved' && <SavedJobsScreen />}
          {currentTab === 'profile' && <ProfileScreen />}
          {currentTab === 'menu' && <MenuScreen />}

          {/* Job Details Modal overlay */}
          {selectedJob && <JobDetailScreen />}

          {/* Bottom 5-Tab Navigation Bar */}
          {!selectedJob && <BottomNavBar />}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    height: '100%',
  },
  mainWrapper: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
});

export default App;
