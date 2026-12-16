import React from 'react';
import { 
  Globe, 
  ExternalLink, 
  ArrowRight, 
  FileText, 
  Award, 
  CreditCard, 
  ShieldCheck, 
  LayoutGrid, 
  Coins, 
  Building, 
  HelpCircle, 
  CheckCircle2, 
  Building2 
} from 'lucide-react';
import { universityServices } from '../data/onlineServices';

interface OnlineServicesSectionProps {
  onNavigate: (path: string) => void;
}

const serviceIconMap: Record<string, React.ElementType> = {
  LayoutGrid,
  Award,
  CreditCard,
  Coins,
  FileText,
  ShieldCheck,
  Building,
  HelpCircle,
  CheckCircle2,
  Building2,
};

export const OnlineServicesSection: React.FC<OnlineServicesSectionProps> = ({ onNavigate }) => {
  const handleServiceClick = (url: string, isExternal: boolean) => {
    if (isExternal) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onNavigate(url);
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-1/3 w-80 h-80 rounded-full bg-blue-500 blur-3xl" />
        <div className="absolute bottom-10 right-1/3 w-80 h-80 rounded-full bg-amber-500 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest mb-2 border border-amber-400/30">
              <Globe className="w-3.5 h-3.5" />
              <span>Digital University Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white tracking-tight">
              Single-Window Digital Governance & Student Portals
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-light mt-1 max-w-2xl">
              Access official Karnataka state platforms, direct online fee collection, paperless e-Office workflows, and digital transcript verification.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/online-services')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
          >
            <span>View All Online Portals</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6-8 Interactive Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {universityServices.slice(0, 8).map((service) => {
            const Icon = serviceIconMap[service.iconName] || Globe;
            return (
              <div
                key={service.id}
                onClick={() => handleServiceClick(service.url, service.isExternal)}
                className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400/50 rounded-xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-md group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-950 text-amber-400 border border-blue-800 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    {service.badge && (
                      <span className="text-[10px] font-extrabold bg-blue-900/60 text-blue-300 border border-blue-700 px-2 py-0.5 rounded">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors leading-snug flex items-center gap-1">
                    <span>{service.name}</span>
                  </h3>

                  <p className="text-xs text-slate-400 font-light mt-1.5 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-400 group-hover:underline flex items-center gap-1">
                    Launch Portal
                    {service.isExternal && <ExternalLink className="w-3 h-3 text-amber-400/80" />}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
