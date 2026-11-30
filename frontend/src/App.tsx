import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { LocationHiringPage } from './pages/public/LocationHiringPage';
import { CategoryHiringPage } from './pages/public/CategoryHiringPage';
import { PricingPage } from './pages/public/PricingPage';
import { PaymentPage } from './pages/public/PaymentPage';
import { BulkHiringPage } from './pages/public/BulkHiringPage';
import { SolutionsPage } from './pages/public/SolutionsPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { AppDownloadPage } from './pages/public/AppDownloadPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { FaqPage } from './pages/public/FaqPage';
import { TermsPage, PrivacyPolicyPage, RefundPolicyPage } from './pages/public/LegalPages';
import { BlogsPage } from './pages/public/BlogsPage';
import { BlogPostPage } from './pages/public/BlogPostPage';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { OtpVerifyPage, ForgotPasswordPage } from './pages/auth/OtpVerifyPage';

// Employer Portal
import { EmployerDashboard } from './pages/employer/EmployerDashboard';
import { CreateJobPage } from './pages/employer/CreateJobPage';
import { ManageJobsPage } from './pages/employer/ManageJobsPage';
import { JobApplicantsPage } from './pages/employer/JobApplicantsPage';
import { EmployerCandidatesPage } from './pages/employer/EmployerCandidatesPage';
import { EmployerPricingPage } from './pages/employer/EmployerPricingPage';
import { EmployerOrdersPage } from './pages/employer/EmployerOrdersPage';
import { CompanyProfilePage } from './pages/employer/CompanyProfilePage';
import { EmployerInterviewsPage } from './pages/employer/EmployerInterviewsPage';

// Admin Panel
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminJobsPage } from './pages/admin/AdminJobsPage';
import { AdminEmployersPage } from './pages/admin/AdminEmployersPage';
import { AdminCandidatesPage } from './pages/admin/AdminCandidatesPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminPricingPage } from './pages/admin/AdminPricingPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminFaqTestimonialsPage } from './pages/admin/AdminFaqTestimonialsPage';
import { AdminSectionPage } from './pages/admin/AdminSectionPages';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';

// Public Layout Wrapper with Header and Footer
const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
          
          {/* Dedicated Location & City Recruiter Landing Pages (Matches hire.getlokalapp.com) */}
          <Route path="/locations" element={<Navigate to="/locations/maharashtra" replace />} />
          <Route path="/locations/:stateSlug" element={<PublicLayout><LocationHiringPage /></PublicLayout>} />
          <Route path="/city/:citySlug" element={<PublicLayout><LocationHiringPage /></PublicLayout>} />

          {/* Dedicated Category Hiring Pages (Matches hire.getlokalapp.com/category/...) */}
          <Route path="/category" element={<Navigate to="/category/security-housekeeping" replace />} />
          <Route path="/category/:categorySlug" element={<PublicLayout><CategoryHiringPage /></PublicLayout>} />

          {/* Job seeker redirection: Mobile App download only, no candidate web portal */}
          <Route path="/jobs" element={<Navigate to="/download-app" replace />} />
          <Route path="/jobs/:id" element={<Navigate to="/download-app" replace />} />
          <Route path="/candidates" element={<Navigate to="/download-app" replace />} />
          <Route path="/candidate/*" element={<Navigate to="/download-app" replace />} />

          <Route path="/pricing" element={<PublicLayout><PricingPage /></PublicLayout>} />
          <Route path="/pricing-mumbai" element={<PublicLayout><PricingPage /></PublicLayout>} />
          <Route path="/payment" element={<PublicLayout><PaymentPage /></PublicLayout>} />
          <Route path="/blogs" element={<PublicLayout><BlogsPage /></PublicLayout>} />
          <Route path="/post/:slug" element={<PublicLayout><BlogPostPage /></PublicLayout>} />
          <Route path="/bulk-hiring" element={<PublicLayout><BulkHiringPage /></PublicLayout>} />
          <Route path="/solutions" element={<PublicLayout><SolutionsPage /></PublicLayout>} />
          <Route path="/how-it-works" element={<PublicLayout><HowItWorksPage /></PublicLayout>} />
          <Route path="/download-app" element={<PublicLayout><AppDownloadPage /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
          <Route path="/faq" element={<PublicLayout><FaqPage /></PublicLayout>} />
          <Route path="/terms" element={<PublicLayout><TermsPage /></PublicLayout>} />
          <Route path="/privacy-policy" element={<PublicLayout><PrivacyPolicyPage /></PublicLayout>} />
          <Route path="/refund-policy" element={<PublicLayout><RefundPolicyPage /></PublicLayout>} />

          {/* Authentication */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/otp-verify" element={<OtpVerifyPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Employer Portal */}
          <Route path="/employer/dashboard" element={<EmployerDashboard />} />
          <Route path="/employer/jobs/create" element={<CreateJobPage />} />
          <Route path="/employer/jobs" element={<ManageJobsPage />} />
          <Route path="/employer/jobs/:id/applicants" element={<JobApplicantsPage />} />
          <Route path="/employer/candidates" element={<EmployerCandidatesPage />} />
          <Route path="/employer/pricing" element={<EmployerPricingPage />} />
          <Route path="/employer/orders" element={<EmployerOrdersPage />} />
          <Route path="/employer/company" element={<CompanyProfilePage />} />
          <Route path="/employer/interviews" element={<EmployerInterviewsPage />} />

          {/* Admin Panel */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/jobs" element={<AdminJobsPage />} />
          <Route path="/admin/employers" element={<AdminEmployersPage />} />
          <Route path="/admin/candidates" element={<AdminCandidatesPage />} />
          <Route path="/admin/categories" element={<AdminCategoriesPage />} />
          <Route path="/admin/pricing" element={<AdminPricingPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/admin/enquiries" element={<AdminFaqTestimonialsPage />} />
          <Route path="/admin/content" element={<AdminFaqTestimonialsPage />} />
          <Route path="/admin/applications" element={<AdminSectionPage section="applications" />} />
          <Route path="/admin/locations" element={<AdminSectionPage section="locations" />} />
          <Route path="/admin/subscriptions" element={<AdminSectionPage section="subscriptions" />} />
          <Route path="/admin/notifications" element={<AdminSectionPage section="notifications" />} />
          <Route path="/admin/reports" element={<AdminSectionPage section="reports" />} />
          <Route path="/admin/audit-logs" element={<AdminSectionPage section="auditLogs" />} />
          <Route path="/admin/settings" element={<AdminSectionPage section="settings" />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;

