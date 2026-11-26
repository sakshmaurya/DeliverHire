import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Left Column: Official Logo, Support Email & Registered Address (Matches Screenshot 3 & 9) */}
        <div className="lg:col-span-2 space-y-4">
          <Logo variant="dark" className="h-9 w-auto" />

          <div className="space-y-1.5 text-xs text-slate-600 font-medium">
            <p>
              <a href="mailto:support@deliverhire.com" className="hover:text-orange-500 transition font-semibold">
                support@deliverhire.com
              </a>
            </p>
            <div className="pt-2 text-slate-500 space-y-0.5 text-[11px] leading-relaxed">
              <p className="font-bold text-slate-700">Registered Address:</p>
              <p>1501, 19th Main Rd, Sector 1, HSR Layout,</p>
              <p>Bangalore, 560102</p>
            </div>
          </div>
        </div>

        {/* Column 2: QUICK LINKS (Matches Screenshot 3 & 9) */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
            QUICK LINKS
          </h4>
          <ul className="space-y-2 text-xs font-semibold text-slate-600">
            <li>
              <Link to="/employer/jobs/create" className="hover:text-orange-500 transition">
                Post a Job
              </Link>
            </li>
            <li>
              <Link to="/download-app" className="hover:text-orange-500 transition">
                Find a Job
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-orange-500 transition">
                Employer Pricing
              </Link>
            </li>
            <li>
              <Link to="/bulk-hiring" className="hover:text-orange-500 transition">
                Bulk Hiring
              </Link>
            </li>
            <li>
              <Link to="/blogs" className="hover:text-orange-500 transition">
                Hiring Blogs
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: HIRE BY LOCATION (Matches Screenshot 3 & 9) */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
            HIRE BY LOCATION
          </h4>
          <ul className="space-y-2 text-xs font-semibold text-slate-600">
            <li><Link to="/locations/andhra-pradesh" className="hover:text-orange-500 transition">Andhra Pradesh</Link></li>
            <li><Link to="/locations/delhi-ncr" className="hover:text-orange-500 transition">Delhi NCR</Link></li>
            <li><Link to="/locations/gujarat" className="hover:text-orange-500 transition">Gujarat</Link></li>
            <li><Link to="/locations/karnataka" className="hover:text-orange-500 transition">Karnataka</Link></li>
            <li><Link to="/locations/maharashtra" className="hover:text-orange-500 transition">Maharashtra</Link></li>
            <li><Link to="/locations/tamil-nadu" className="hover:text-orange-500 transition">Tamil Nadu</Link></li>
            <li><Link to="/locations/telangana" className="hover:text-orange-500 transition">Telangana</Link></li>
          </ul>
        </div>

        {/* Column 4: ABOUT & LEGAL (Matches Screenshot 3 & 9) */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
            ABOUT
          </h4>
          <ul className="space-y-2 text-xs font-semibold text-slate-600">
            <li><Link to="/terms" className="hover:text-orange-500 transition">Terms & Conditions</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-orange-500 transition">Privacy policy</Link></li>
            <li><Link to="/refund-policy" className="hover:text-orange-500 transition">Refund Policy</Link></li>
            <li><Link to="/about" className="hover:text-orange-500 transition">About Us</Link></li>
          </ul>

          <div className="flex items-center gap-3 pt-2 text-slate-700">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-orange-100 flex items-center justify-center transition">
              <img src="/assets/lokal/linkedin.svg" alt="LinkedIn" className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-orange-100 flex items-center justify-center transition">
              <img src="/assets/lokal/facebook.svg" alt="Facebook" className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Strip (Matches Screenshot 3 & 9) */}
      <div className="max-w-7xl mx-auto pt-10 mt-10 border-t border-slate-100 text-center text-[11px] text-slate-400 font-medium">
        Copyright © 2026 DeliverHire. All rights reserved.
      </div>
    </footer>
  );
};
