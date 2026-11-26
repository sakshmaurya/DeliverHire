import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'navbar' | 'dark' | 'icon' | 'app-icon' | 'light';
  className?: string;
  withLink?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  withLink = true,
}) => {
  // If placed inside the dark navbar, use crisp white text for "Deliver"
  const isDarkBg = variant === 'navbar' || variant === 'light';

  const logoContent = (
    <div className={`inline-flex items-center gap-2.5 select-none transition-transform duration-200 group-hover:scale-105 ${className}`}>
      {/* Premium Delivery Orange Badge with Play Indicator */}
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#FB923C] to-[#F97316] flex items-center justify-center shadow-lg shadow-orange-500/30 border border-orange-400/40 shrink-0">
        <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-white ml-0.5 filter drop-shadow-sm" />
      </div>

      <div className="flex flex-col justify-center">
        <span className={`font-black text-xl sm:text-2xl tracking-tight leading-none ${isDarkBg ? 'text-white' : 'text-slate-900'}`}>
          Deliver<span className="text-[#F97316]">Hire</span>
        </span>
        <span className={`text-[10px] font-extrabold uppercase tracking-widest leading-none pt-1 ${isDarkBg ? 'text-orange-200/90' : 'text-slate-400'}`}>
          Verified Hiring
        </span>
      </div>
    </div>
  );

  if (!withLink) {
    return <div className="inline-flex items-center">{logoContent}</div>;
  }

  return (
    <Link to="/" className="inline-flex items-center focus:outline-none group">
      {logoContent}
    </Link>
  );
};
