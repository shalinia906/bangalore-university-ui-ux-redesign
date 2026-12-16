import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  X, 
  ArrowRight, 
  BookOpen, 
  BellRing, 
  GraduationCap, 
  Building2, 
  Globe, 
  ExternalLink, 
  CornerDownLeft 
} from 'lucide-react';
import { universityDepartments, universityPrograms } from '../data/academics';
import { universityNotifications } from '../data/notifications';
import { universityServices } from '../data/onlineServices';
import { campusFacilities } from '../data/facilities';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Keyboard escape handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open search triggered globally
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const results: {
      type: string;
      title: string;
      subtitle: string;
      link: string;
      isExternal?: boolean;
      icon: React.ElementType;
    }[] = [];

    // Search Departments
    universityDepartments.forEach((dept) => {
      if (
        dept.name.toLowerCase().includes(q) ||
        dept.faculty.toLowerCase().includes(q) ||
        dept.headOfDepartment.toLowerCase().includes(q) ||
        dept.programsOffered.some((p) => p.toLowerCase().includes(q))
      ) {
        results.push({
          type: 'Department',
          title: dept.name,
          subtitle: `${dept.faculty} • Head: ${dept.headOfDepartment}`,
          link: `/academics?faculty=${encodeURIComponent(dept.faculty)}`,
          icon: BookOpen,
        });
      }
    });

    // Search Programs
    universityPrograms.forEach((prog) => {
      if (
        prog.name.toLowerCase().includes(q) ||
        prog.degreeLevel.toLowerCase().includes(q) ||
        prog.faculty.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Academic Program',
          title: prog.name,
          subtitle: `${prog.duration} • Eligibility: ${prog.eligibility.substring(0, 50)}...`,
          link: '/admissions',
          icon: GraduationCap,
        });
      }
    });

    // Search Notifications
    universityNotifications.forEach((notif) => {
      if (
        notif.title.toLowerCase().includes(q) ||
        notif.category.toLowerCase().includes(q) ||
        (notif.refNumber && notif.refNumber.toLowerCase().includes(q))
      ) {
        results.push({
          type: 'Notification',
          title: notif.title,
          subtitle: `${notif.date} • ${notif.category} • Ref: ${notif.refNumber || 'BU'}`,
          link: '/notifications',
          icon: BellRing,
        });
      }
    });

    // Search Online Services
    universityServices.forEach((serv) => {
      if (
        serv.name.toLowerCase().includes(q) ||
        serv.description.toLowerCase().includes(q) ||
        (serv.acronym && serv.acronym.toLowerCase().includes(q))
      ) {
        results.push({
          type: 'Online Service',
          title: serv.name,
          subtitle: serv.description,
          link: serv.url,
          isExternal: serv.isExternal,
          icon: Globe,
        });
      }
    });

    // Search Facilities
    campusFacilities.forEach((fac) => {
      if (fac.name.toLowerCase().includes(q) || fac.description.toLowerCase().includes(q)) {
        results.push({
          type: 'Campus Facility',
          title: fac.name,
          subtitle: fac.description.substring(0, 80) + '...',
          link: '/facilities',
          icon: Building2,
        });
      }
    });

    return results;
  }, [query]);

  if (!isOpen) return null;

  const handleSelectResult = (link: string, isExternal?: boolean) => {
    onClose();
    if (isExternal) {
      window.open(link, '_blank', 'noopener,noreferrer');
    } else {
      onNavigate(link);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center p-4 sm:p-6 md:p-20 bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
          <Search className="w-5 h-5 text-blue-900 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search departments, courses, notifications, circulars, syllabus..."
            className="w-full text-sm sm:text-base bg-transparent border-none outline-hidden text-slate-900 placeholder:text-slate-400 font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 text-xs font-bold"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-2 divide-y divide-slate-100">
          {!query.trim() ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-xs text-slate-500 font-medium">
                Try searching for: <span className="text-blue-900 font-bold">"Computer Science"</span>, <span className="text-blue-900 font-bold">"Results"</span>, <span className="text-blue-900 font-bold">"Admissions 2026"</span>, <span className="text-blue-900 font-bold">"Library"</span>, or <span className="text-blue-900 font-bold">"UUCMS"</span>.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {['M.Sc Computer Science', 'Exam Results', 'PG Admissions', 'Central Library', 'UUCMS', 'Fee Payment'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-900 border border-slate-200 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-8 text-center text-slate-500 text-xs">
              No results found for "<span className="font-semibold text-slate-800">{query}</span>".
            </div>
          ) : (
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block px-2 pb-1">
                Matching Results ({searchResults.length})
              </span>
              {searchResults.map((res, i) => {
                const Icon = res.icon;
                return (
                  <button
                    key={i}
                    onClick={() => handleSelectResult(res.link, res.isExternal)}
                    className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all flex items-start justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-900 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-slate-100 text-slate-700">
                            {res.type}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors mt-0.5">
                          {res.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 line-clamp-1 font-light">
                          {res.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center text-slate-400 group-hover:text-blue-900">
                      {res.isExternal ? (
                        <ExternalLink className="w-4 h-4" />
                      ) : (
                        <CornerDownLeft className="w-4 h-4" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>Bangalore University Unified Search</span>
          <span className="font-mono text-[10px]">Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
