import React from 'react';
import { 
  GraduationCap, 
  Award, 
  FileSpreadsheet, 
  CreditCard, 
  BookOpen, 
  Calendar, 
  Library, 
  BellRing,
  ExternalLink,
  Coins
} from 'lucide-react';

interface QuickAccessGridProps {
  onNavigate: (path: string) => void;
}

export const QuickAccessGrid: React.FC<QuickAccessGridProps> = ({ onNavigate }) => {
  const quickItems = [
    {
      id: 'admissions',
      title: 'Admissions 2026–27',
      subtitle: 'PG, UG & Ph.D Portal',
      icon: GraduationCap,
      color: 'from-amber-500 to-amber-600',
      textColor: 'text-amber-950',
      action: () => onNavigate('/admissions'),
      badge: 'Active',
    },
    {
      id: 'results',
      title: 'Exam Results',
      subtitle: 'Semester Marks Cards',
      icon: Award,
      color: 'from-blue-600 to-indigo-700',
      textColor: 'text-white',
      action: () => onNavigate('/examination#results'),
    },
    {
      id: 'uucms',
      title: 'UUCMS Portal',
      subtitle: 'State Degree System',
      icon: FileSpreadsheet,
      color: 'from-emerald-600 to-teal-700',
      textColor: 'text-white',
      action: () => window.open('https://uucms.karnataka.gov.in', '_blank'),
      isExternal: true,
    },
    {
      id: 'fees',
      title: 'Online Fee Payment',
      subtitle: 'SBI Collect Gateway',
      icon: CreditCard,
      color: 'from-[#002147] to-slate-900',
      textColor: 'text-white',
      action: () => window.open('https://www.onlinesbi.sbi/sbicollect/icollecthome.htm', '_blank'),
      isExternal: true,
    },
    {
      id: 'calendar',
      title: 'Academic Calendar',
      subtitle: 'Terms & Schedules',
      icon: Calendar,
      color: 'from-violet-600 to-purple-700',
      textColor: 'text-white',
      action: () => onNavigate('/academics#calendar'),
    },
    {
      id: 'syllabus',
      title: 'NEP Syllabus',
      subtitle: 'Course Curricula PDF',
      icon: BookOpen,
      color: 'from-cyan-600 to-blue-700',
      textColor: 'text-white',
      action: () => onNavigate('/academics#syllabus'),
    },
    {
      id: 'library',
      title: 'Central Library',
      subtitle: '3.25L Books & e-Journals',
      icon: Library,
      color: 'from-rose-600 to-pink-700',
      textColor: 'text-white',
      action: () => onNavigate('/facilities#library'),
    },
    {
      id: 'ssp',
      title: 'SSP Scholarships',
      subtitle: 'State Post-Matric Fund',
      icon: Coins,
      color: 'from-orange-600 to-amber-700',
      textColor: 'text-white',
      action: () => window.open('https://ssp.postmatric.karnataka.gov.in', '_blank'),
      isExternal: true,
    },
  ];

  return (
    <section className="relative -mt-8 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/80 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100/80">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#002147] flex items-center gap-2">
              <span className="w-1.5 h-4 bg-blue-600 rounded-full" />
              Quick Student & Faculty Access
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Direct access to essential university services, portals, and digital resources.
            </p>
          </div>
          <span className="text-[11px] font-black uppercase tracking-widest text-[#002147] hidden sm:inline-block bg-blue-50/80 px-2.5 py-1 rounded-full border border-blue-100">
            Digital Campus
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {quickItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className="flex flex-col items-center text-center p-3.5 rounded-2xl bg-white/70 backdrop-blur-xs hover:bg-white border border-slate-100 hover:border-blue-400/80 shadow-xs hover:shadow-md transition-all duration-200 group relative"
              >
                {item.badge && (
                  <span className="absolute -top-1.5 right-1 text-[9px] font-black bg-amber-500 text-slate-950 px-2 py-0.2 rounded-full shadow-xs">
                    {item.badge}
                  </span>
                )}

                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${item.color} ${item.textColor} flex items-center justify-center mb-2 shadow-xs group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-0.5">
                  Check Now
                </span>

                <span className="text-xs font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-1 flex items-center gap-0.5">
                  {item.title}
                  {item.isExternal && <ExternalLink className="w-2.5 h-2.5 text-slate-400 shrink-0" />}
                </span>
                <span className="text-[10px] text-slate-500 line-clamp-1 mt-0.5 font-medium">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
