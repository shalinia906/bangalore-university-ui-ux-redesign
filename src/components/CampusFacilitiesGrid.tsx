import React from 'react';
import { 
  Building2, 
  ArrowRight, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Trees, 
  Library, 
  Cpu 
} from 'lucide-react';
import { campusFacilities } from '../data/facilities';

interface CampusFacilitiesGridProps {
  onNavigate: (path: string) => void;
}

export const CampusFacilitiesGrid: React.FC<CampusFacilitiesGridProps> = ({ onNavigate }) => {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-widest mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Campus Infrastructure</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
              World-Class Facilities Across 1,100 Verdant Acres
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-light mt-1 max-w-2xl">
              Equipped with modern research centers, computerized libraries, ecological bio-parks, publication departments, and residential complexes.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/facilities')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-900 hover:text-blue-700 transition-colors shrink-0"
          >
            <span>Explore All Campus Facilities</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {campusFacilities.slice(0, 4).map((facility) => (
            <div
              key={facility.id}
              onClick={() => onNavigate('/facilities')}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Photo */}
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-amber-300 font-extrabold text-[10px] uppercase px-2.5 py-0.5 rounded border border-white/10">
                    {facility.category}
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                    {facility.name}
                  </h3>

                  <p className="text-xs text-slate-600 font-light line-clamp-3 leading-relaxed">
                    {facility.description}
                  </p>

                  {facility.timings && (
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 pt-1">
                      <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{facility.timings}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action */}
              <div className="p-4 pt-0">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 group-hover:text-amber-600 transition-colors">
                  <span>View Details & Location</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
