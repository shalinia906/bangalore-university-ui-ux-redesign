import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  GraduationCap, 
  Building, 
  Briefcase, 
  CreditCard, 
  ExternalLink, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface LoginPortalsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const LoginPortalsModal: React.FC<LoginPortalsModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  if (!isOpen) return null;

  const portals = [
    {
      id: 'uucms-student',
      title: 'Student UUCMS Login',
      subtitle: 'Unified Karnataka State Higher Education portal for course registration, internal marks & exam hall tickets.',
      icon: GraduationCap,
      action: () => window.open('https://uucms.karnataka.gov.in', '_blank'),
      color: 'blue',
      badge: 'State Portal',
    },
    {
      id: 'faculty-eoffice',
      title: 'Faculty & Staff e-Office',
      subtitle: 'Paperless governance, electronic file processing, leave applications, and departmental workflows.',
      icon: Briefcase,
      action: () => window.open('https://eoffice.karnataka.gov.in', '_blank'),
      color: 'indigo',
      badge: 'Govt e-Office',
    },
    {
      id: 'college-affiliation',
      title: 'Affiliated Colleges Portal',
      subtitle: 'Annual college affiliation renewal, seat matrix submission, and student admission approvals.',
      icon: Building,
      action: () => onNavigate('/administration#affiliation'),
      color: 'emerald',
      badge: 'College Desk',
    },
    {
      id: 'sbi-collect',
      title: 'SBI Collect Fee Payment',
      subtitle: 'Direct online payment gateway for examination fees, revaluation, duplicate marks cards, and convocation.',
      icon: CreditCard,
      action: () => window.open('https://www.onlinesbi.sbi/sbicollect/icollecthome.htm', '_blank'),
      color: 'amber',
      badge: 'Fee Gateway',
    },
  ];

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Bangalore University Portals & Logins
              </h3>
              <p className="text-xs text-slate-300 font-light">
                Select your designated access gateway
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Portal Options Grid */}
        <div className="p-5 space-y-3 bg-slate-50">
          {portals.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.id}
                onClick={() => {
                  onClose();
                  p.action();
                }}
                className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-blue-400 transition-all cursor-pointer flex items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center shrink-0 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                        {p.title}
                      </h4>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.2 rounded bg-slate-100 text-slate-600">
                        {p.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-light mt-0.5 line-clamp-2 leading-relaxed">
                      {p.subtitle}
                    </p>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-blue-900 group-hover:text-white text-slate-500 flex items-center justify-center shrink-0 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Official University Authorization Gateways</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 font-bold text-slate-800 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
