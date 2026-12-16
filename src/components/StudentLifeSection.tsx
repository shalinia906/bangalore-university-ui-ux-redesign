import React from 'react';
import { 
  HeartHandshake, 
  Home, 
  Trophy, 
  Briefcase, 
  ShieldAlert, 
  Smile, 
  Stethoscope, 
  Users, 
  Accessibility, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface StudentLifeSectionProps {
  onNavigate: (path: string) => void;
}

export const StudentLifeSection: React.FC<StudentLifeSectionProps> = ({ onNavigate }) => {
  const studentServices = [
    {
      id: 'hostels',
      title: 'University Hostels',
      description: 'Modern residential facilities for PG & Ph.D scholars with Wi-Fi, hygienic dining, and 24/7 security.',
      icon: Home,
      color: 'blue',
      link: '/student-life#hostels',
    },
    {
      id: 'sports',
      title: 'Sports & Gymnasium',
      description: '400m synthetic stadium, indoor pavilion, and gymnasium training state & national level champions.',
      icon: Trophy,
      color: 'amber',
      link: '/student-life#sports',
    },
    {
      id: 'placement',
      title: 'Placement & Career Guidance',
      description: 'Active industry recruitment drives, corporate internships, soft-skill workshops, and mock interviews.',
      icon: Briefcase,
      color: 'emerald',
      link: '/student-life#placement',
    },
    {
      id: 'nss',
      title: 'NSS & Social Outreach',
      description: 'Over 200 NSS units undertaking environmental plantation, rural development camps, and blood donation.',
      icon: HeartHandshake,
      color: 'rose',
      link: '/student-life#nss',
    },
    {
      id: 'health',
      title: 'Health Centre & Insurance',
      description: '24x7 outpatient medical dispensary, diagnostic pathology lab, doctors on call, and emergency ambulance.',
      icon: Stethoscope,
      color: 'cyan',
      link: '/facilities#health',
    },
    {
      id: 'anti-ragging',
      title: 'Anti-Ragging & ICC Cell',
      description: 'Strict zero-tolerance policy, 24/7 anti-ragging squad, and Internal Complaints Committee for gender safety.',
      icon: ShieldAlert,
      color: 'red',
      link: '/student-life#anti-ragging',
    },
    {
      id: 'eoc',
      title: 'Equal Opportunity & Braille Wing',
      description: 'Empowerment cells for SC/ST/OBC, minorities, and Braille Audio-Resource Centre for differently-abled scholars.',
      icon: Accessibility,
      color: 'purple',
      link: '/student-life#eoc',
    },
    {
      id: 'grievance',
      title: 'Student Grievance Redressal',
      description: 'Online transparent ticketing system for swift redressing of student academic, fee, and hostel concerns.',
      icon: Users,
      color: 'indigo',
      link: '/student-life#grievance',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-widest mb-2">
              <Smile className="w-3.5 h-3.5" />
              <span>Campus Life & Welfare</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
              A Vibrant, Inclusive & Safe Community for Every Scholar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-light mt-1 max-w-2xl">
              Comprehensive student welfare programs, athletic infrastructure, healthcare, cultural clubs, and zero-tolerance safety frameworks.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/student-life')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-900 hover:text-blue-700 transition-colors shrink-0"
          >
            <span>View All Student Portals</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 8 Student Support & Welfare Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studentServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => onNavigate(service.link)}
                className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-emerald-300 transition-all duration-200 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-3 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-900 transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-light mt-1.5 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-900">
                  <span>Access Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
