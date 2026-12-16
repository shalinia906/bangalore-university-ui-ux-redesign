import React, { useState } from 'react';
import { 
  Quote, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  X, 
  Award,
  BookOpen
} from 'lucide-react';
import { viceChancellorData } from '../data/universityData';

export const ViceChancellorSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-16 sm:py-20 bg-white/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#002147] rounded-3xl text-white overflow-hidden shadow-2xl border border-white/10 relative">
          {/* Ambient lighting glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10 lg:p-12 items-center relative z-10">
            {/* Left Column: Photograph & Academic Credentials */}
            <div className="lg:col-span-5 flex flex-col items-center sm:flex-row lg:flex-col gap-6 text-center sm:text-left lg:text-center">
              <div className="relative">
                <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl bg-slate-900 shrink-0">
                  <img
                    src={viceChancellorData.image}
                    alt={viceChancellorData.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {/* Official Desk Badge */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-3.5 py-1 rounded-full shadow-lg whitespace-nowrap">
                  Vice-Chancellor's Desk
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  {viceChancellorData.name}
                </h3>
                <p className="text-xs text-amber-300 font-bold uppercase tracking-wider">
                  {viceChancellorData.nameKn}
                </p>
                <p className="text-xs text-slate-200 font-light">
                  {viceChancellorData.qualifications}
                </p>
                <p className="text-[11px] text-slate-300">
                  Vice-Chancellor, Bangalore University
                </p>
              </div>
            </div>

            {/* Right Column: Message Excerpt & Vision */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-amber-400">
                <Quote className="w-8 h-8 opacity-75 text-amber-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-300 bg-white/10 px-2.5 py-1 rounded-full border border-white/15">
                  Leadership Address
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-white tracking-tight leading-snug">
                "Harmonizing Scientific Rigor with Humanitarian Wisdom"
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
                {viceChancellorData.excerpt}
              </p>

              <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 space-y-1.5 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Administrative Block, Jnana Bharathi Campus, Bengaluru - 560056</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>vc@bangaloreuniversity.ac.in</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-lg transform hover:-translate-y-0.5"
                >
                  <span>Read Full Vice-Chancellor's Message</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Message Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-white/95 backdrop-blur-xl text-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-white/80 max-h-[85vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
              aria-label="Close Message Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 border-b border-slate-200/80 pb-4 mb-4">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-amber-500 shrink-0 shadow-md">
                <img
                  src={viceChancellorData.image}
                  alt={viceChancellorData.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {viceChancellorData.name}
                </h3>
                <p className="text-xs text-blue-900 font-bold">
                  {viceChancellorData.designation}
                </p>
                <p className="text-[11px] text-slate-500">
                  {viceChancellorData.office}
                </p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed font-light">
              {viceChancellorData.fullMessage.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
              <span className="text-xs font-serif italic text-slate-500">
                "Jnanam Vijnana Sahitam" — Bangalore University
              </span>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#002147] hover:bg-[#001736] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
