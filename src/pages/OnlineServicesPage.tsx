import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  Globe, 
  ExternalLink, 
  Search, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { universityServices } from '../data/onlineServices';

interface OnlineServicesPageProps {
  onNavigate: (path: string) => void;
}

export const OnlineServicesPage: React.FC<OnlineServicesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Student Services', 'Examination', 'Faculty & Staff', 'Government & State', 'Public & Affiliation'];

  const filteredServices = universityServices.filter((s) => {
    const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchQuery =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.acronym && s.acronym.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchQuery;
  });

  const handleLaunch = (url: string, isExternal: boolean) => {
    if (isExternal) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onNavigate(url);
    }
  };

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Online Services', href: '/online-services' }, { label: 'Digital Portals Directory' }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <Globe className="w-3.5 h-3.5" />
            <span>Digital Governance & E-Services</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Online University Services & Portals Directory
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            One-stop portal directory for UUCMS, Online Examination Results, SBI Collect Fees, SSP Scholarships, and DigiLocker NAD Verifications.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Online Services"
          items={[{ id: 'all', label: 'Online Services', href: '/online-services' }, { id: 'uucms', label: 'UUCMS', href: 'https://uucms.karnataka.gov.in' }, { id: 'fees', label: 'Online Fee Payment', href: '/online-payment' }, { id: 'results', label: 'Results Portal', href: '/examination#results' }]}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">
        {/* Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  selectedCategory === cat
                    ? 'bg-blue-950 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services, portals..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              onClick={() => handleLaunch(service.url, service.isExternal)}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:shadow-lg hover:border-blue-400 transition-all flex flex-col justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-100">
                    {service.category}
                  </span>
                  {service.badge && (
                    <span className="text-[10px] font-extrabold bg-amber-500 text-slate-950 px-2 py-0.5 rounded">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                  {service.name}
                </h3>

                <p className="text-xs text-slate-600 font-light line-clamp-3 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-blue-900 group-hover:text-amber-600 flex items-center gap-1">
                  Launch Portal
                  {service.isExternal && <ExternalLink className="w-3.5 h-3.5 text-slate-400" />}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-amber-600 transition-all" />
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
};
