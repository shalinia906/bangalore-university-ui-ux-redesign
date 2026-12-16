import React, { useState, useMemo, useEffect } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  BellRing, 
  Search, 
  Download, 
  Calendar, 
  Filter, 
  FileText, 
  Sparkles 
} from 'lucide-react';
import { universityNotifications } from '../data/notifications';
import { NotificationItem } from '../types';
import { cmsKeys, loadRows, type NotificationCmsRow } from '../data/simpleCms';

interface NotificationsPageProps {
  onNavigate: (path: string) => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const defaults:NotificationCmsRow[] = universityNotifications.map(n=>({id:n.id,title:n.title,date:n.date,category:n.category,refNumber:n.refNumber||'',summary:n.summary||'',downloadUrl:n.downloadUrl||'',fileSize:n.fileSize||''}));
  const [cmsNotifications,setCmsNotifications]=useState<NotificationCmsRow[]>(()=>loadRows(cmsKeys.NOTIFICATIONS,defaults));
  useEffect(()=>{const refresh=()=>setCmsNotifications(loadRows(cmsKeys.NOTIFICATIONS,defaults));window.addEventListener('bu-cms-change',refresh);window.addEventListener('storage',refresh);return()=>{window.removeEventListener('bu-cms-change',refresh);window.removeEventListener('storage',refresh)}},[]);

  const categories = ['All', 'Admissions', 'Examination', 'Academic', 'Tenders', 'Administration', 'Scholarship'];

  const filteredNotifications = useMemo(() => {
    return cmsNotifications.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchQuery =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.refNumber && item.refNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery, cmsNotifications]);

  const handleDownload = (item: NotificationCmsRow) => { if(item.downloadUrl && item.downloadUrl !== '#') window.open(item.downloadUrl,'_blank'); else alert('No PDF has been attached to this notification yet.'); };

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Notifications', href: '/notifications' }, { label: 'Circulars & Official Orders' }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <BellRing className="w-3.5 h-3.5" />
            <span>Official University Gazette</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Notifications, Circulars & Announcements Archive
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Search and download verified official administrative orders, examination schedules, admission updates, and procurement tenders.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Notices & Notifications"
          items={[{ id: 'all', label: 'All Notifications', href: '/notifications' }, { id: 'academic', label: 'Academic', href: '/notifications?category=Academic' }, { id: 'examination', label: 'Examination', href: '/notifications?category=Examination' }, { id: 'admissions', label: 'Admissions', href: '/notifications?category=Admissions' }, { id: 'circulars', label: 'Circulars & Tenders', href: '/notifications?category=Circulars' }]}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">
        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  selectedCategory === cat
                    ? 'bg-blue-950 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search circular title, ref no..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Notifications List Table / Cards */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
          {filteredNotifications.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No circulars or notifications found matching your search.
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5 sm:max-w-3xl">
                  <div className="flex items-center gap-2 flex-wrap text-[11px]">
                    <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {notif.category}
                    </span>
                    {false && (
                      <span className="bg-amber-500 text-slate-950 font-black text-[9px] uppercase px-1.5 py-0.2 rounded-full animate-pulse">
                        NEW
                      </span>
                    )}
                    <span className="text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {notif.date}
                    </span>
                    {notif.refNumber && (
                      <span className="font-mono text-slate-500 text-[10px]">
                        Ref: {notif.refNumber}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                    {notif.title}
                  </h3>

                  {notif.summary && (
                    <p className="text-xs text-slate-600 font-light line-clamp-2">
                      {notif.summary}
                    </p>
                  )}
                </div>

                <div className="shrink-0 flex items-center justify-end">
                  <button
                    onClick={() => handleDownload(notif)}
                    className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-blue-950 hover:text-white text-slate-800 font-bold text-xs transition-all flex items-center gap-1.5 group/btn"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-600 group-hover/btn:text-amber-400" />
                    <span>Download PDF ({notif.fileSize || 'Standard'})</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        </div>
      </div>
    </div>
  );
};
