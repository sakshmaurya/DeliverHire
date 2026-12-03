import React, { useState } from 'react';
import { X, ArrowRight, Smartphone, Building2, Sparkles, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { triggerAppRedirection, isMobileDevice } from '../../utils/appRedirection';

export type RoleModalType = 'login' | 'create_job';

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: RoleModalType;
  onOpenAppRedirect?: () => void;
}

export const RoleSelectionModal: React.FC<RoleSelectionModalProps> = ({
  isOpen,
  onClose,
  type,
  onOpenAppRedirect,
}) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'candidate' | 'employer'>('employer');

  if (!isOpen) return null;

  const handleConfirm = () => {
    onClose();
    if (selectedRole === 'candidate') {
      if (isMobileDevice()) {
        triggerAppRedirection({ targetPath: 'home' });
      } else if (onOpenAppRedirect) {
        onOpenAppRedirect();
      } else {
        navigate('/download-app');
      }
    } else {
      if (type === 'login' || !isAuthenticated) {
        navigate('/login');
      } else {
        navigate('/employer/jobs/create');
      }
    }
  };

  const isLoginModal = type === 'login';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150 p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1.5 pr-6">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
            {isLoginModal ? 'How would you like to login?' : 'Pls confirm what you would like to do?'}
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Select the option that best describes you.
          </p>
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {/* Candidate / Job Seeker Option */}
          <div
            onClick={() => setSelectedRole('candidate')}
            className={`p-4 rounded-2xl border-2 transition cursor-pointer relative flex items-center justify-between ${
              selectedRole === 'candidate'
                ? 'border-orange-500 bg-orange-50/60 shadow-sm ring-1 ring-orange-500'
                : 'border-slate-200 hover:border-slate-300 bg-white'
            }`}
          >
            <div className="space-y-0.5">
              <h4 className="text-sm font-black text-slate-900">
                {isLoginModal ? "I'm a Job Seeker" : "I'm Looking For A Job"}
              </h4>
              <p className="text-xs text-slate-500 font-medium">
                {isLoginModal
                  ? 'Login to find jobs near you'
                  : 'Find jobs near you on the DeliverHire App'}
              </p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selectedRole === 'candidate'
                ? 'border-orange-500 bg-[#F97316] text-white'
                : 'border-slate-300'
            }`}>
              {selectedRole === 'candidate' && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </div>

          {/* Employer / Hiring Option */}
          <div
            onClick={() => setSelectedRole('employer')}
            className={`p-4 rounded-2xl border-2 transition cursor-pointer relative flex items-center justify-between ${
              selectedRole === 'employer'
                ? 'border-orange-500 bg-orange-50/60 shadow-sm ring-1 ring-orange-500'
                : 'border-slate-200 hover:border-slate-300 bg-white'
            }`}
          >
            {/* 40% OFF Pill (Matches Screenshot 6) */}
            {!isLoginModal && (
              <span className="absolute -top-2.5 right-4 bg-emerald-500 text-white font-black text-[10px] px-2.5 py-0.5 rounded-full shadow-sm">
                40% OFF
              </span>
            )}

            <div className="space-y-0.5">
              <h4 className="text-sm font-black text-slate-900">
                {isLoginModal ? "I'm an Employer" : "I'm Hiring Staff"}
              </h4>
              <p className="text-xs text-slate-500 font-medium">
                {isLoginModal
                  ? 'Login to manage your job listings'
                  : 'Create a job listing and receive candidates'}
              </p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selectedRole === 'employer'
                ? 'border-orange-500 bg-[#F97316] text-white'
                : 'border-slate-300'
            }`}>
              {selectedRole === 'employer' && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={handleConfirm}
            className="w-full py-3.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

