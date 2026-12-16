import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Trees, 
  BookOpen, 
  Building2, 
  School 
} from 'lucide-react';
import { universityStats } from '../data/universityData';

const iconMap: Record<string, React.ElementType> = {
  GraduationCap,
  Award,
  Trees,
  BookOpen,
  Building2,
  School,
};

export const StatsSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 bg-[#002147] text-white relative overflow-hidden">
      {/* Background Graphic Patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-400 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-blue-400 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider mb-3 shadow-md">
            <Award className="w-3.5 h-3.5" />
            <span>Institutional Eminence</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-white">
            Six Decades of Transforming Lives Through Knowledge
          </h2>
          <p className="mt-3 text-sm text-slate-200 font-light max-w-2xl mx-auto">
            From the historic Central College to the sprawling 1,100-acre Jnana Bharathi campus, Bangalore University remains at the vanguard of research, multidisciplinary teaching, and social mobility.
          </p>
        </div>

        {/* Statistics Cards Grid with Frosted Glass Panels */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {universityStats.map((stat) => {
            const Icon = iconMap[stat.icon] || GraduationCap;
            return (
              <div
                key={stat.id}
                className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 group shadow-lg"
              >
                <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 text-amber-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-amber-300 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-white mt-1 line-clamp-2">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-200 mt-1 font-light">
                  {stat.subtext}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
