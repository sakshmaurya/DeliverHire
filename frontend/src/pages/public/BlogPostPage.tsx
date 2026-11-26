import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import blogsData from '../../data/blogsData.json';
import { ArrowLeft, BookOpen, Share2, Check, ArrowRight } from 'lucide-react';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = React.useState(false);

  const post = blogsData.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white min-h-screen py-12 font-sans">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Blogs</span>
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-orange-500 transition px-3 py-1.5 rounded-xl border border-slate-200"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Article</span>
              </>
            )}
          </button>
        </div>

        {/* Article Header */}
        <header className="space-y-4">
          <span className="inline-block bg-orange-50 text-orange-950 border border-orange-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {post.category || 'Hiring Advice'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
            {post.title}
          </h1>
          <p className="text-sm text-slate-500 font-medium">
            Published by DeliverHire Editorial Team • 5 min read
          </p>
        </header>

        {/* Featured Image */}
        {post.img && (
          <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-slate-100 shadow-sm border border-slate-200">
            <img
              src={post.img}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Article Body */}
        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed font-normal pt-4">
          {post.paragraphs && post.paragraphs.length > 0 ? (
            post.paragraphs.map((p, idx) => (
              <p key={idx} className="leading-relaxed">
                {p}
              </p>
            ))
          ) : (
            <p className="leading-relaxed">{post.snippet}</p>
          )}
        </div>

        {/* Recruiter Hiring Callout Box */}
        <div className="my-12 p-8 bg-gradient-to-r from-blue-50 via-slate-50 to-blue-50 rounded-3xl border border-orange-200 space-y-4 text-center sm:text-left sm:flex sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h3 className="font-black text-slate-900 text-lg">Hiring staff for your business?</h3>
            <p className="text-xs text-slate-600 mt-1">Get verified candidate profiles within 15 minutes of posting.</p>
          </div>
          <Link
            to="/employer/jobs/create"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md transition active:scale-95 shrink-0"
          >
            <span>Post a Job</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </article>
    </div>
  );
};

