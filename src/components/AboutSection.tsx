import React from 'react';
import campusImage from '../assets/images/regenerated_image_1788506410466.jpg';
import { 
  ArrowRight, 
  Target, 
  Compass, 
  History, 
  Award, 
  CheckCircle2, 
  Trees 
} from 'lucide-react';
import { visionMission } from '../data/universityData';

interface AboutSectionProps {
  onNavigate: (path: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] relative overflow-hidden">
      {/* Frosted ambient background gradient */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-br from-[#002147] to-blue-800 opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Campus Visuals with Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80">
              <img
                src={campusImage}
                alt="Bangalore University Campus Architecture"
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/90 via-[#002147]/30 to-transparent" />

              {/* Bottom Overlay Info - Frosted card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                  Principal Campus
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  Jnana Bharathi Campus (1,100 Acres)
                </h3>
                <p className="text-[11px] text-slate-200 font-light mt-0.5">
                  Mysuru Road, Bengaluru, Karnataka - 560056
                </p>
              </div>
            </div>

            {/* Floating NAAC Badge Card */}
            <div className="absolute -top-4 -right-4 sm:-right-6 bg-amber-500 text-slate-950 p-4 rounded-2xl shadow-xl border-2 border-white max-w-[190px] hidden sm:block">
              <div className="flex items-center gap-1.5 mb-1">
                <Award className="w-5 h-5 text-slate-950" />
                <span className="text-xs font-black uppercase tracking-tight">NAAC A++</span>
              </div>
              <p className="text-[11px] font-bold leading-tight text-slate-950">
                Score: <strong>3.75 CGPA</strong> (Highest in Karnataka State)
              </p>
            </div>
          </div>

          {/* Right Column: Academic Introduction & Essence */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50/90 text-[#002147] border border-blue-200/80 text-[10px] font-black uppercase tracking-widest">
              <span>About Bangalore University</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#002147] tracking-tight leading-tight">
              A Premier State University Nurturing Global Minds in Bengaluru
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Established in July 1964 as an offshoot of the historic University of Mysore and Central College, <strong>Bangalore University</strong> has evolved into one of the largest academic institutions in Asia. Located in India’s high-technology capital, the university harmonizes classical humanities and Kannada literature with advanced research in nanoscience, AI, biochemistry, and management sciences.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
              Guided by its revered motto <span className="font-serif italic font-semibold text-[#002147]">"Jnanam Vijnana Sahitam"</span> (Knowledge with Wisdom), Bangalore University fosters inclusive access for students from all socio-economic backgrounds while maintaining stringent standards in pedagogy and ethical research.
            </p>

            {/* Key Pillars Checklist with Frosted cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-slate-700 font-medium">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-white/70 backdrop-blur-xs border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>UGC & AICTE Recognized Public University</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-white/70 backdrop-blur-xs border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>6 Faculties & 48 Postgraduate Departments</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-white/70 backdrop-blur-xs border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Central Library with 3.25 Lakh+ Volumes</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-white/70 backdrop-blur-xs border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Ecological 1,100-Acre Bio-Park Research Belt</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#002147] hover:bg-[#001736] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <span>Read Full University Profile</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Highlight Cards: Vision, Mission, History, Accreditations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14">
          {/* Card 1: Vision */}
          <div
            onClick={() => onNavigate('/about#vision-mission')}
            className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/80 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#002147] flex items-center justify-center mb-3 group-hover:bg-[#002147] group-hover:text-white transition-colors shadow-2xs">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
              Vision & Ethos
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
              {visionMission.vision}
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-900 mt-3 group-hover:translate-x-1 transition-transform">
              Learn More →
            </span>
          </div>

          {/* Card 2: Mission */}
          <div
            onClick={() => onNavigate('/about#vision-mission')}
            className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/80 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-3 group-hover:bg-emerald-800 group-hover:text-white transition-colors shadow-2xs">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
              Core Mission
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
              Delivering accessible, multidisciplinary higher education, impactful patents, and student entrepreneurship.
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 mt-3 group-hover:translate-x-1 transition-transform">
              Learn More →
            </span>
          </div>

          {/* Card 3: History & Heritage */}
          <div
            onClick={() => onNavigate('/about#timeline')}
            className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/80 shadow-xs hover:shadow-md hover:border-amber-300 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-900 flex items-center justify-center mb-3 group-hover:bg-amber-800 group-hover:text-white transition-colors shadow-2xs">
              <History className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-900 transition-colors">
              History & Heritage
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
              60+ Years legacy tracing back to Central College (1858) and formal university establishment in 1964.
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 mt-3 group-hover:translate-x-1 transition-transform">
              View Timeline →
            </span>
          </div>

          {/* Card 4: Accreditations */}
          <div
            onClick={() => onNavigate('/about#naac')}
            className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/80 shadow-xs hover:shadow-md hover:border-purple-300 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-900 flex items-center justify-center mb-3 group-hover:bg-purple-900 group-hover:text-white transition-colors shadow-2xs">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-900 transition-colors">
              NAAC A++ Distinction
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
              Ranked with 3.75 CGPA in 4th cycle. Complete institutional autonomy and national funding recognition.
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-900 mt-3 group-hover:translate-x-1 transition-transform">
              Accreditation Details →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
