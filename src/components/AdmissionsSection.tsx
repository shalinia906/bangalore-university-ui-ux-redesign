import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  Clock, 
  Globe 
} from 'lucide-react';
import { universityPrograms } from '../data/academics';

interface AdmissionsSectionProps {
  onNavigate: (path: string) => void;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'All' | 'PG' | 'UG' | 'Ph.D'>('All');

  const admissionStreams = [
    {
      id: 'pg',
      type: 'PG',
      title: 'Postgraduate Programs (PG)',
      subtitle: '50+ Courses in Sciences, Arts, Commerce & Management',
      duration: '2 Years (4 Semesters)',
      status: 'Admissions Open (Round-1 Counseling)',
      features: ['Centralized University Merit List', 'Specialized Super-Specialties', 'CBCS & NEP Schemes'],
      cta: 'Apply for PG 2026',
      link: '/admissions#pg',
    },
    {
      id: 'phd',
      type: 'Ph.D',
      title: 'Ph.D & Doctoral Research',
      subtitle: '42 Doctoral Research Departments & Centrally Funded Fellowships',
      duration: '3 to 6 Years',
      status: 'Entrance Exam Notification Active',
      features: ['UGC-NET / JRF Exemption Quota', 'Advanced USIC Lab Access', 'Interdisciplinary Guides'],
      cta: 'Ph.D Guidelines & Application',
      link: '/admissions#phd',
    },
    {
      id: 'ug',
      type: 'UG',
      title: 'Undergraduate Degrees (UG)',
      subtitle: 'B.A, B.Sc, B.Com, BBA, BCA across 665+ Affiliated Colleges',
      duration: '3 or 4 Years (NEP Honours)',
      status: 'Admission via UUCMS State Portal',
      features: ['Single-Window UUCMS Enrollment', 'Choice of 100+ Combinations', 'Skill Certificate Add-ons'],
      cta: 'UUCMS Portal Guide',
      link: '/admissions#ug',
    },
    {
      id: 'integrated',
      type: 'Integrated',
      title: '5-Year Integrated Master Programs',
      subtitle: 'B.A. LL.B (Hons), Integrated M.Sc Biological & Physical Sciences',
      duration: '5 Years (10 Semesters)',
      status: 'Entrance Applications Invited',
      features: ['Direct Master Certification', 'Bar Council of India Approved Law', 'Seamless Transition'],
      cta: 'Explore Integrated Courses',
      link: '/admissions#integrated',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest mb-2 border border-amber-400/30">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Admissions 2026–27</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white tracking-tight">
              Begin Your Transformative Academic Journey at Bangalore University
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-light mt-1 max-w-2xl">
              Explore diverse postgraduate, doctoral, integrated, and professional degree options with transparent counseling and merit-based enrollments.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/admissions')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shrink-0"
          >
            <span>View Admissions Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Major Admission Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {admissionStreams.map((stream) => (
            <div
              key={stream.id}
              className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-blue-900/60 text-blue-300 px-2.5 py-0.5 rounded border border-blue-700/50">
                    {stream.type}
                  </span>
                  <span className="text-[10px] font-medium text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {stream.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                  {stream.title}
                </h3>

                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {stream.subtitle}
                </p>

                <div className="pt-2 space-y-1.5 text-xs text-slate-300">
                  {stream.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="text-[11px]">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-700/60 mt-4">
                <button
                  onClick={() => onNavigate(stream.link)}
                  className="w-full py-2 px-3 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 group/btn"
                >
                  <span>{stream.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Highlights / Help Desk Strip */}
        <div className="bg-slate-800/50 rounded-xl p-4 sm:p-5 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">
                Need Help with 2026 Admissions?
              </h4>
              <p className="text-slate-400 text-[11px]">
                Centralized Admission Desk, Central College & JB Campus • Helpline: 080-22961000
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={() => onNavigate('/admissions#fees')}
              className="px-3.5 py-1.5 rounded-md bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold"
            >
              Fee Structure (PDF)
            </button>
            <button
              onClick={() => onNavigate('/admissions#prospectus')}
              className="px-3.5 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow"
            >
              Download Prospectus
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
