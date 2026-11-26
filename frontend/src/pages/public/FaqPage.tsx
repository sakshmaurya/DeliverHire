import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { FAQ } from '../../types';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    api.getFaqs().then((res) => {
      if (res.faqs) setFaqs(res.faqs);
    });
  }, []);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
            Help Center
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm">
            Everything you need to know about posting delivery jobs, candidate screening, and candidate rights.
          </p>

          {/* Search */}
          <div className="pt-4 max-w-md mx-auto">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <Search className="w-4 h-4 text-orange-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions (e.g. bike, payment, OTP)..."
                className="w-full text-xs font-medium focus:outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {[
              { label: 'All Questions', val: 'all' },
              { label: 'For Employers', val: 'employer' },
              { label: 'For Delivery Riders', val: 'candidate' },
              { label: 'Pricing & Plans', val: 'pricing' },
            ].map((tab) => (
              <button
                key={tab.val}
                onClick={() => setActiveCategory(tab.val)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition ${activeCategory === tab.val
                  ? 'bg-[#F97316] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-orange-300'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs List */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center text-xs text-slate-500">
              No matching questions found.
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => (
              <div
                key={faq.id}
                className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-xs sm:text-sm hover:text-orange-500 transition"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${openIndex === idx ? 'rotate-180 text-orange-500' : ''
                      }`}
                  />
                </button>
                {openIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

