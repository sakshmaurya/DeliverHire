import React from 'react';
import { Link } from 'react-router-dom';
import blogsData from '../../data/blogsData.json';
import { ArrowRight, BookOpen, Clock, Calendar, ChevronRight } from 'lucide-react';

export const BlogsPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Top Hero */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-950 border border-orange-200 text-xs font-bold">
          <BookOpen className="w-3.5 h-3.5 text-orange-500" />
          <span>DeliverHire Hiring Insights</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Top Hiring & Staffing Blogs
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Actionable recruitment advice, blue-collar hiring strategies, and insights for business owners and fleet managers across India.
        </p>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogsData.map((post) => (
            <Link
              key={post.slug}
              to={`/post/${post.slug}`}
              className="group bg-white rounded-3xl border border-slate-200 hover:border-orange-500 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                  <img
                    src={post.img || '/assets/lokal/hero-recruiter.webp'}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#111827]/85 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {post.category || 'Hiring Advice'}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h2 className="text-lg font-black text-slate-900 group-hover:text-orange-500 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {post.snippet}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-500">
                <span>Read Full Article</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recruiter CTA Banner */}
      <section className="bg-slate-50 border-t border-slate-200 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            The search for hiring staff ends here
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Access 1.5 Cr verified candidates and get your first responses within hours on DeliverHire.
          </p>
          <div>
            <Link
              to="/employer/jobs/create"
              className="inline-block px-8 py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm shadow-md transition active:scale-95"
            >
              Post a Job for Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

