import React, { useState, useMemo } from 'react';
import { 
  BellRing, 
  Search, 
  Download, 
  FileText, 
  Calendar, 
  Filter, 
  ArrowRight, 
  Sparkles,
  ExternalLink,
  Tag
} from 'lucide-react';
import { universityNotifications } from '../data/notifications';
import { NotificationItem } from '../types';

interface NotificationsNewsSectionProps {
  onNavigate: (path: string) => void;
}

export const NotificationsNewsSection: React.FC<NotificationsNewsSectionProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Admissions', 'Examination', 'Academic', 'Tenders', 'Administration'];

  const filteredNotifications = useMemo(() => {
    return universityNotifications.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.refNumber && item.refNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const leftColumnItems = filteredNotifications.filter((_, idx) => idx % 2 === 0);
  const rightColumnItems = filteredNotifications.filter((_, idx) => idx % 2 !== 0);

  const handleDownloadNotice = (item: NotificationItem) => {
    alert(`Downloading official circular: "${item.title}"\nRef: ${item.refNumber || 'BU/OFFICIAL'}\nFile Size: ${item.fileSize || 'PDF'}`);
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-100/70 border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-widest mb-2">
              <BellRing className="w-3.5 h-3.5" />
              <span>Official Notices & Gazette</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
              Announcements, Circulars & Examination Notifications
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-light mt-1">
              Real-time official orders issued by the Vice-Chancellor, Registrar, and Registrar (Evaluation).
            </p>
          </div>

          <button
            onClick={() => onNavigate('/notifications')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-900 hover:text-blue-700 transition-colors"
          >
            <span>View All Notifications Archive</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Filter and Search Bar with Frosted Glass Styling */}
        <div className="bg-white/80 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-white/80 shadow-xs mb-6 flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#002147] text-white shadow-xs'
                    : 'bg-white/70 hover:bg-white text-slate-700 border border-slate-200/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, ref no..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white/70 backdrop-blur-xs border border-slate-200 rounded-xl focus:outline-hidden focus:bg-white focus:border-blue-500 transition-colors text-slate-800"
            />
          </div>
        </div>

        {/* 2-Column Organized Grid of Notification Cards */}
        {filteredNotifications.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 text-center text-slate-500 text-xs border border-white/80">
            No notifications found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Column 1 */}
            <div className="space-y-3.5">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200/80 text-xs font-bold text-[#002147] uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>Primary Circulars</span>
              </div>
              {leftColumnItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-white/80 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-blue-50 text-[#002147] font-bold border border-blue-200/80 text-[10px]">
                          {item.category}
                        </span>
                        {item.isNew && (
                          <span className="px-2 py-0.2 rounded-full bg-amber-500 text-slate-950 font-black text-[9px] uppercase tracking-wider animate-pulse">
                            NEW
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    {item.refNumber && (
                      <p className="text-[10px] text-slate-500 font-mono">
                        Ref: {item.refNumber}
                      </p>
                    )}

                    {item.summary && (
                      <p className="text-[11px] text-slate-600 font-light line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100/80">
                    <span className="text-[10px] text-slate-400 font-medium">
                      PDF Document • {item.fileSize || 'Standard'}
                    </span>
                    <button
                      onClick={() => handleDownloadNotice(item)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-blue-700 hover:underline"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-600" />
                      <span>Download Circular</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="space-y-3.5">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200/80 text-xs font-bold text-[#002147] uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-amber-600" />
                <span>Academic & Examination Notices</span>
              </div>
              {rightColumnItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-white/80 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all duration-200 flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-amber-50 text-amber-950 font-bold border border-amber-200/80 text-[10px]">
                          {item.category}
                        </span>
                        {item.isNew && (
                          <span className="px-2 py-0.2 rounded-full bg-amber-500 text-slate-950 font-black text-[9px] uppercase tracking-wider animate-pulse">
                            NEW
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    {item.refNumber && (
                      <p className="text-[10px] text-slate-500 font-mono">
                        Ref: {item.refNumber}
                      </p>
                    )}

                    {item.summary && (
                      <p className="text-[11px] text-slate-600 font-light line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100/80">
                    <span className="text-[10px] text-slate-400 font-medium">
                      PDF Document • {item.fileSize || 'Standard'}
                    </span>
                    <button
                      onClick={() => handleDownloadNotice(item)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-blue-700 hover:underline"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-600" />
                      <span>Download Circular</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
