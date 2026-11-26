import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  ChevronDown,
  LogOut,
  LayoutDashboard,
  PlusCircle,
  ArrowRight
} from 'lucide-react';
import { RoleSelectionModal, RoleModalType } from '../common/RoleSelectionModal';
import { AppRedirectModal } from '../common/AppRedirectModal';
import { Logo } from '../common/Logo';

// Reset on browser reload so the popup appears every time the website is reloaded/first opened
let hasShownFirstVisitModal = false;

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [roleModalState, setRoleModalState] = useState<{ isOpen: boolean; type: RoleModalType }>({
    isOpen: false,
    type: 'create_job',
  });

  // Automatically show confirmation popup on first load / website reload
  useEffect(() => {
    if (!hasShownFirstVisitModal && !isAuthenticated) {
      hasShownFirstVisitModal = true;
      const timer = setTimeout(() => {
        setRoleModalState({ isOpen: true, type: 'create_job' });
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated]);

  const openLoginRoleModal = () => {
    setRoleModalState({ isOpen: true, type: 'login' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* 1. Top Notice Banner (Matches hire.getlokalapp.com exactly with shimmer & pulse) */}
      <div className="ncr-banner" role="region" aria-label="Special offer for Delhi NCR">
        <div className="ncr-inner">
          <span className="ncr-tag">
            <i className="ncr-dot"></i>
            SPECIAL OFFER · DELHI NCR
          </span>
          <p className="ncr-text">
            Hire verified candidates, job listings start at just{' '}
            <span className="ncr-price">₹1,199</span>
          </p>
          <Link to="/pricing" className="ncr-cta">
            Check pricing <span>→</span>
          </Link>
        </div>
      </div>

      {/* 2. Floating Rounded Executive Navy Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2">
        <nav className="w-full bg-[#0F172A] border border-slate-800 rounded-2xl sm:rounded-3xl h-14 sm:h-16 px-5 sm:px-8 flex items-center justify-between shadow-xl shadow-slate-950/20">

          {/* Official Brand Logo */}
          <Logo variant="navbar" className="h-10 sm:h-12 w-auto" />

          {/* Right Action: ONLY Login Button (Matches Screenshot 1, 4, 7 Exactly) */}
          <div className="flex items-center">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-full bg-white text-slate-900 text-xs font-bold shadow-sm hover:bg-slate-50 transition"
                >
                  <div className="w-6 h-6 rounded-full bg-[#F97316] text-slate-950 font-black text-xs flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 text-xs">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="font-bold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 capitalize">{user.role} Account</p>
                    </div>

                    {user.role === 'employer' && (
                      <>
                        <Link
                          to="/employer/dashboard"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-orange-50 hover:text-orange-600 font-semibold"
                        >
                          <LayoutDashboard className="w-4 h-4 text-orange-500" />
                          Dashboard
                        </Link>
                        <Link
                          to="/employer/jobs/create"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-orange-50 hover:text-orange-600 font-semibold"
                        >
                          <PlusCircle className="w-4 h-4 text-orange-500" />
                          Post Job
                        </Link>
                      </>
                    )}

                    <div className="border-t border-slate-100 my-1"></div>
                    <button
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        logout();
                      }}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 font-semibold"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Executive Sapphire Blue Login Button */
              <button
                onClick={openLoginRoleModal}
                className="px-6 sm:px-7 py-2 sm:py-2.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/25 transition active:scale-95"
              >
                Login
              </button>
            )}
          </div>

        </nav>
      </div>

      {/* Role Confirmation Modal (Screenshot 4 & 6) */}
      <RoleSelectionModal
        isOpen={roleModalState.isOpen}
        onClose={() => setRoleModalState((prev) => ({ ...prev, isOpen: false }))}
        type={roleModalState.type}
        onOpenAppRedirect={() => setIsAppModalOpen(true)}
      />

      {/* Candidate App Redirection Modal */}
      <AppRedirectModal
        isOpen={isAppModalOpen}
        onClose={() => setIsAppModalOpen(false)}
      />
    </header>
  );
};
