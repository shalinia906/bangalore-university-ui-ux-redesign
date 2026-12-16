import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  Award, 
  ShieldCheck, 
  HeartHandshake, 
  Globe 
} from 'lucide-react';
import { UniversityLogo } from './UniversityLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 text-xs border-t border-white/10">
      {/* Top Banner: NAAC & Govt Identity - Frosted style */}
      <div className="bg-[#002147]/95 backdrop-blur-md py-3 px-4 sm:px-6 lg:px-8 border-b border-white/10 text-xs text-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2 font-medium">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Bangalore University — Conferred with <strong>NAAC 'A++' Grade (3.75 CGPA)</strong></span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-300 font-light">
            <span>UGC Autonomous Status</span>
            <span>•</span>
            <span>Estd. 1964</span>
            <span>•</span>
            <span>Government of Karnataka</span>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Col 1: University Brand & Contact (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div onClick={() => onNavigate('/')} className="cursor-pointer">
              <UniversityLogo variant="white" size="sm" />
            </div>

            <p className="text-slate-400 text-xs leading-relaxed font-light">
              Premier public collegiate state university offering multidisciplinary education, pioneering research, and inclusive student support across its 1,100-acre Jnana Bharathi and historic Central College campuses.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Jnana Bharathi Campus, Mysuru Road, Bengaluru, Karnataka - 560056, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>EPABX: +91-080-22961000 / 23213000</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>registrar@bangaloreuniversity.ac.in</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Navigation Hub
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-amber-300 transition-colors">
                  About Bangalore University
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/administration')} className="hover:text-amber-300 transition-colors">
                  Administration & Officers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/academics')} className="hover:text-amber-300 transition-colors">
                  48 Departments
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/admissions')} className="hover:text-amber-300 transition-colors">
                  Admissions 2026–27 (PG / Ph.D)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/research')} className="hover:text-amber-300 transition-colors">
                  Research & Development Cell
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/student-life')} className="hover:text-amber-300 transition-colors">
                  Student Life & Hostels
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/facilities')} className="hover:text-amber-300 transition-colors">
                  Central Library & 1100-Acre Bio-Park
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-amber-300 transition-colors">
                  Contact & Campus Maps
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Student & Exam Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Online Portals
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => onNavigate('/examination')} className="hover:text-amber-300 transition-colors">
                  Online Examination Results
                </button>
              </li>
              <li>
                <a href="https://uucms.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>UUCMS Karnataka Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="https://www.onlinesbi.sbi/sbicollect/icollecthome.htm" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>Online Fee Payment (SBI Collect)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="https://ssp.postmatric.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>State Scholarship Portal (SSP)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="https://nad.digitallocker.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>NAD DigiLocker Certificates</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <button onClick={() => onNavigate('/about#rti')} className="hover:text-amber-300 transition-colors">
                  RTI Information Officers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/notifications')} className="hover:text-amber-300 transition-colors">
                  Tenders & Procurement
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Emergency Helplines (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              24/7 Helplines
            </h4>
            <div className="space-y-2.5 text-[11px]">
              <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-xs border border-white/10 shadow-inner">
                <span className="text-slate-400 block font-medium">Anti-Ragging Squad</span>
                <span className="text-amber-400 font-bold">1800-180-5522</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-xs border border-white/10 shadow-inner">
                <span className="text-slate-400 block font-medium">Campus Ambulance</span>
                <span className="text-amber-400 font-bold">080-22961200</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-xs border border-white/10 shadow-inner">
                <span className="text-slate-400 block font-medium">Women Safety / ICC</span>
                <span className="text-amber-400 font-bold">080-22961050</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Legal Policy Bar */}
      <div className="bg-black/90 py-4 px-4 sm:px-6 lg:px-8 border-t border-white/10 text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div>
            <p>© {new Date().getFullYear()} Bangalore University, Jnana Bharathi, Bengaluru. All rights reserved.</p>
            <p className="text-slate-600 text-[10px]">Designed & Maintained in accordance with Government of Karnataka Guidelines & WCAG 2.1 Standards.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-slate-400">
            <button onClick={() => onNavigate('/about#disclaimer')} className="hover:text-slate-200">
              Disclaimer
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('/about#privacy')} className="hover:text-slate-200">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('/about#accessibility')} className="hover:text-slate-200">
              Accessibility
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('/about#sitemap')} className="hover:text-slate-200">
              Sitemap
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
