import React, { useState } from 'react';
import { 
  BookOpen, 
  Atom, 
  Palette, 
  TrendingUp, 
  GraduationCap, 
  Scale, 
  Cpu, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Download,
  Calendar
} from 'lucide-react';
import { academicFaculties, universityDepartments } from '../data/academics';

interface AcademicsExplorerProps {
  onNavigate: (path: string) => void;
}

const facultyIcons: Record<string, React.ElementType> = {
  Science: Atom,
  Arts: Palette,
  'Commerce & Management': TrendingUp,
  Education: GraduationCap,
  Law: Scale,
  Engineering: Cpu,
};

export const AcademicsExplorer: React.FC<AcademicsExplorerProps> = ({ onNavigate }) => {
  const [selectedFaculty, setSelectedFaculty] = useState<string>('Science');

  const activeFaculty = academicFaculties.find((f) => f.id === selectedFaculty) || academicFaculties[0];
  const departmentsInFaculty = universityDepartments.filter((d) => d.faculty === selectedFaculty);

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-widest mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Academic Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
              Six Multidisciplinary Faculties & 48 Postgraduate Departments
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-light mt-1 max-w-2xl">
              Fostering deep pedagogical rigor, cutting-edge laboratory research, and choice-based credit curricula.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigate('/academics#syllabus')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-semibold shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-blue-900" />
              <span>NEP Syllabus (PDF)</span>
            </button>
            <button
              onClick={() => onNavigate('/academics#calendar')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-950 hover:bg-blue-900 text-white text-xs font-semibold shadow-xs"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Academic Calendar</span>
            </button>
          </div>
        </div>

        {/* Faculties Tab Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-8">
          {academicFaculties.map((fac) => {
            const Icon = facultyIcons[fac.id] || BookOpen;
            const isSelected = selectedFaculty === fac.id;
            return (
              <button
                key={fac.id}
                onClick={() => setSelectedFaculty(fac.id)}
                className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-blue-950 text-white border-blue-950 shadow-md transform -translate-y-0.5'
                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200/90'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-amber-400 text-slate-950' : 'bg-blue-50 text-blue-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                    isSelected ? 'bg-white/20 text-slate-200' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {fac.departmentCount} Depts
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-bold leading-tight">
                    {fac.name}
                  </h4>
                  <span className={`text-[10px] font-light block mt-0.5 ${
                    isSelected ? 'text-amber-200' : 'text-slate-500'
                  }`}>
                    {fac.nameKn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Faculty Overview Box */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
                Active Faculty Focus
              </span>
              <h3 className="text-lg font-bold text-slate-900">
                {activeFaculty.name} ({activeFaculty.nameKn})
              </h3>
              <p className="text-xs text-slate-600 font-light mt-1 max-w-3xl leading-relaxed">
                {activeFaculty.description}
              </p>
            </div>
            <button
              onClick={() => onNavigate(`/academics?faculty=${encodeURIComponent(activeFaculty.id)}`)}
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-blue-700 hover:underline shrink-0"
            >
              <span>Explore All {activeFaculty.departmentCount} Departments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Departments Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departmentsInFaculty.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-blue-300 transition-all duration-200 p-5 flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                    Estd. {dept.establishedYear}
                  </span>
                  <span className="text-slate-500 font-medium">
                    Intake: {dept.intakeCapacity || '60+'} Seats
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                  {dept.name}
                </h4>

                <p className="text-[11px] text-slate-500 font-medium italic">
                  Head: {dept.headOfDepartment}
                </p>

                <p className="text-xs text-slate-600 font-light line-clamp-2 leading-relaxed">
                  {dept.description}
                </p>

                {/* Programs Offered Pills */}
                <div className="pt-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-1">
                    Programs Offered:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {dept.programsOffered.map((prog, pIdx) => (
                      <span
                        key={pIdx}
                        className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded"
                      >
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Department Contact / Action Bar */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate max-w-[150px]">{dept.location.split(',')[0]}</span>
                </div>
                <button
                  onClick={() => onNavigate('/academics')}
                  className="inline-flex items-center gap-1 font-bold text-blue-900 hover:text-amber-600 transition-colors text-xs"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
