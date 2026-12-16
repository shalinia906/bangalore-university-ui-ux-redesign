import React, { useState } from 'react';
import { 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  X, 
  Share2, 
  BookOpen 
} from 'lucide-react';
import { universityNews } from '../data/newsEvents';
import { NewsItem } from '../types';

export const NewsEventsSection: React.FC = () => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider mb-2 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Campus Buzz & Happenings</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#002147] tracking-tight">
              Latest News, Symposia & Academic Events
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-light mt-1">
              Highlights of recent achievements, conferences, convocation milestones, and university research stories.
            </p>
          </div>

          <button
            onClick={() => setSelectedNews(universityNews[0])}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#002147] hover:text-blue-700 transition-colors"
          >
            <span>View All News & Press Releases</span>
            <ArrowRight className="w-4 h-4 text-amber-500" />
          </button>
        </div>

        {/* News Cards Grid with Frosted Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {universityNews.map((news) => (
            <div
              key={news.id}
              onClick={() => setSelectedNews(news)}
              className="bg-white/80 backdrop-blur-md rounded-2xl border border-white/80 overflow-hidden shadow-2xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#002147]/85 backdrop-blur-xs text-amber-300 font-black text-[9px] uppercase px-2.5 py-1 rounded-full border border-white/20">
                    {news.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {news.date}
                    </span>
                    {news.readTime && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {news.readTime}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug">
                    {news.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-light line-clamp-3 leading-relaxed">
                    {news.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 pt-0">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 group-hover:text-amber-600 transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full News Story Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-white/95 backdrop-blur-xl text-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-white/80 max-h-[85vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
              aria-label="Close Article Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#002147] font-bold border border-blue-200 text-[10px]">
                  {selectedNews.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {selectedNews.date}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 leading-snug">
                {selectedNews.title}
              </h2>

              <div className="h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-900 shadow-md">
                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed font-light">
                {selectedNews.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-light">
                  Published by Public Relations Department, Bangalore University
                </span>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="px-5 py-2 rounded-xl bg-[#002147] hover:bg-[#001736] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
