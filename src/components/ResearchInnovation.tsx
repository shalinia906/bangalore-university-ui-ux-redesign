import React from 'react';
import { 
  Sparkles, 
  Cpu, 
  Lightbulb, 
  FileCode, 
  Award, 
  ArrowRight, 
  Layers, 
  Microscope, 
  TrendingUp 
} from 'lucide-react';

interface ResearchInnovationProps {
  onNavigate: (path: string) => void;
}

export const ResearchInnovation: React.FC<ResearchInnovationProps> = ({ onNavigate }) => {
  const researchPillars = [
    {
      id: 'rd-cell',
      title: 'Research & Development (R&D) Cell',
      subtitle: 'Central research governance, project sanctioning, ethics compliance, and inter-institutional tie-ups.',
      icon: Microscope,
      tag: '₹50+ Cr Grants',
      link: '/research#rd-cell',
    },
    {
      id: 'usic',
      title: 'Central Instrumentation Facility (USIC)',
      subtitle: 'Advanced analytical suite housing 400MHz NMR, FE-SEM, Powder XRD, and high-performance computing.',
      icon: Cpu,
      tag: 'State-of-the-Art',
      link: '/facilities#usic',
    },
    {
      id: 'incubation',
      title: 'University Incubation & Startup Hub',
      subtitle: 'Seed funding, corporate mentorship, and incubation for student deep-tech, bio-tech, and social innovations.',
      icon: Lightbulb,
      tag: 'Innovation Hub',
      link: '/research#incubation',
    },
    {
      id: 'patents',
      title: 'Intellectual Property (IPR) & Patents',
      subtitle: 'Facilitating patent filings, technological commercialization, copyright registrations, and industry transfers.',
      icon: Award,
      tag: '25+ Patents',
      link: '/research#patents',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-bold uppercase tracking-widest mb-2">
              <Microscope className="w-3.5 h-3.5" />
              <span>Research, Innovation & Incubation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
              Advancing Breakthrough Scientific Discoveries in Bengaluru
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-light mt-1 max-w-2xl">
              From DST-PURSE funded nanotech centers to rural socio-economic studies, Bangalore University fosters discovery and commercial innovation.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/research')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-900 hover:text-blue-700 transition-colors shrink-0"
          >
            <span>Explore Research Ecosystem</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Research Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {researchPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                onClick={() => onNavigate(pillar.link)}
                className="bg-slate-50 hover:bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-950 flex items-center justify-center group-hover:bg-indigo-950 group-hover:text-amber-400 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-extrabold bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded-full">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-950 transition-colors leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-light mt-2 line-clamp-3 leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-950 group-hover:text-amber-600 transition-colors">
                    Learn Details
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 group-hover:text-amber-600 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Research Metrics Strip */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Doctoral Fellowships & Funding
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Are you interested in pursuing Ph.D Research at Bangalore University?
            </h3>
            <p className="text-xs text-slate-300 font-light max-w-2xl">
              Access the doctoral handbook, UGC/CSIR-JRF guidelines, Ph.D course work schedules, and online thesis submission repository.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('/research#phd-guidelines')}
              className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all"
            >
              Ph.D Guidelines (PDF)
            </button>
            <button
              onClick={() => onNavigate('/research#funded-projects')}
              className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold transition-all"
            >
              Funded Projects List
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
