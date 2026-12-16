import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  GraduationCap, 
  Calendar, 
  CheckCircle2, 
  FileText, 
  CreditCard, 
  AlertCircle, 
  ExternalLink 
} from 'lucide-react';
import { universityPrograms } from '../data/academics';

interface AdmissionsPageProps {
  onNavigate: (path: string) => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onNavigate }) => {
  const [selectedDegree, setSelectedDegree] = useState<'All' | 'Postgraduate (PG)' | 'Doctoral (Ph.D)' | 'Undergraduate (UG)'>('All');

  const filteredPrograms = universityPrograms.filter(
    (p) => selectedDegree === 'All' || p.degreeLevel === selectedDegree
  );

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Students', href: '/official/students' }, { label: 'Admission' }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Admissions</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Admissions Hub — Postgraduate, Ph.D & Undergraduate
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Centralized counseling, transparent merit ranking, and online enrollment across Bangalore University departments and affiliated colleges.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Admissions"
          items={[{ id: 'overview', label: 'Admissions Overview', href: '/admissions' }, { id: 'programs', label: 'Programs & Eligibility', href: '/academics' }, { id: 'notices', label: 'Admission Notices', href: '/notifications?category=Admissions' }, { id: 'fees', label: 'Fee & Payment Services', href: '/online-services#fees' }]}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">
        {/* Active Admission Alert Banner */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 text-amber-950">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Current Admissions Updates
              </h3>
              <p className="text-xs text-slate-700 mt-0.5">
                For the latest admission notifications, application dates, entrance-exam notices, counselling updates and official announcements, check the Bangalore University official website.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://bangaloreuniversity.karnataka.gov.in/en"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-blue-950 text-white font-bold text-xs flex items-center gap-1.5 shadow"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>Official BU Current Updates</span>
            </a>
          </div>
        </div>

        {/* Step-by-Step Application Roadmap */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-xl font-bold text-slate-900">
            Four-Step Online Admission Flow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Registration & Portal', desc: 'Create account on University PG Portal or UUCMS with Aadhaar and SSLC register number.' },
              { step: '02', title: 'Upload & Preference', desc: 'Submit qualifying marks cards, reservation caste/income certificates, and priority department choices.' },
              { step: '03', title: 'Fee Payment', desc: 'Pay application fee online via SBI Collect gateway (Debit/Credit/UPI/Net Banking).' },
              { step: '04', title: 'Merit & Counseling', desc: 'Download provisional rank list and attend centralized offline/online document verification counseling.' },
            ].map((s, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 relative group">
                <span className="text-2xl font-black font-display text-blue-900/20 group-hover:text-blue-900/40 transition-colors">
                  {s.step}
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">{s.title}</h4>
                <p className="text-xs text-slate-600 font-light mt-1 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Programs Catalog with Degree Filter */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Offered Programs & Eligibility Criteria
              </h2>
              <p className="text-xs text-slate-500">
                Browse detailed course prerequisites, intake capacities, and durations.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Postgraduate (PG)', 'Doctoral (Ph.D)', 'Undergraduate (UG)'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedDegree(lvl as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    selectedDegree === lvl
                      ? 'bg-blue-950 text-white'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:shadow-lg hover:border-blue-300 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {prog.degreeLevel}
                    </span>
                    <span className="text-slate-500 font-medium">
                      Duration: {prog.duration}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 leading-snug">
                    {prog.name}
                  </h4>

                  <p className="text-xs text-slate-600 font-light line-clamp-3 leading-relaxed">
                    <strong>Eligibility:</strong> {prog.eligibility}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-bold">
                    Check official notification for current status
                  </span>
                  <a
                    href="https://bangaloreuniversity.karnataka.gov.in/en"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1"
                  >
                    <span>Current Updates</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
