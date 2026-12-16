import React, { useState, useMemo } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  BookOpen, 
  Search, 
  Download, 
  Calendar, 
  Atom, 
  Palette, 
  TrendingUp, 
  GraduationCap, 
  Scale, 
  Cpu, 
  MapPin, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { academicFaculties, universityDepartments, academicCalendars } from '../data/academics';

interface AcademicsPageProps {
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

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  const [selectedFaculty, setSelectedFaculty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'departments' | 'syllabus' | 'calendar'>('departments');

  const filteredDepts = useMemo(() => {
    return universityDepartments.filter((d) => {
      const matchFaculty = selectedFaculty === 'All' || d.faculty === selectedFaculty;
      const matchSearch =
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.headOfDepartment.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.programsOffered.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchFaculty && matchSearch;
    });
  }, [selectedFaculty, searchQuery]);

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Academics', href: '/academics' }, { label: activeTab.toUpperCase() }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Curricular & Pedagogical Architecture</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Academic Programs & Departments
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Explore 48 Postgraduate departments across 6 multidisciplinary faculties, National Education Policy (NEP) curricula, and academic calendars.
          </p>
        </div>
      </div>

      <div className="section-mobile-nav">
        <label htmlFor="section-nav-select">Academics</label>
        <select id="section-nav-select" value={activeTab} onChange={(e) => setActiveTab(e.target.value as any)}>
          <option key="departments" value="departments">Departments</option>
          <option key="syllabus" value="syllabus">Syllabus & Curriculum</option>
          <option key="calendar" value="calendar">Academic Calendar</option>
        </select>
      </div>

      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Academics"
          items={[{ id: 'departments', label: 'Departments' }, { id: 'syllabus', label: 'Syllabus & Curriculum' }, { id: 'calendar', label: 'Academic Calendar' }]}
          activeId={activeTab}
          onSelect={(id) => setActiveTab(id as any)}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">


        {/* TAB 1: DEPARTMENTS */}
        {activeTab === 'departments' && (
          <div className="space-y-6">
            {/* Filter and Search Controls */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                <button
                  onClick={() => setSelectedFaculty('All')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    selectedFaculty === 'All'
                      ? 'bg-blue-950 text-white'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  All Faculties (48)
                </button>
                {academicFaculties.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFaculty(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                      selectedFaculty === f.id
                        ? 'bg-blue-950 text-white'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {f.name} ({f.departmentCount})
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search departments or programs..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-hidden focus:bg-white"
                />
              </div>
            </div>

            {/* Department Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDepts.map((dept) => (
                <div
                  key={dept.id}
                  className="bg-white rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-blue-300 transition-all p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                        {dept.faculty}
                      </span>
                      <span className="text-slate-500 font-medium">
                        Estd. {dept.establishedYear}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 leading-snug">
                      {dept.name}
                    </h4>

                    <p className="text-xs text-slate-500 font-medium italic">
                      Head: {dept.headOfDepartment}
                    </p>

                    <p className="text-xs text-slate-600 font-light leading-relaxed">
                      {dept.description}
                    </p>

                    <div className="pt-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-1">
                        Courses & Programs:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {dept.programsOffered.map((p, pI) => (
                          <span
                            key={pI}
                            className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {dept.location.split(',')[0]}
                    </span>
                    <button
                      onClick={() => alert(`Department details for ${dept.name}\nEmail: ${dept.email}\nPhone: ${dept.phone}`)}
                      className="font-bold text-blue-900 hover:text-amber-600 flex items-center gap-1"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SYLLABUS */}
        {activeTab === 'syllabus' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                National Education Policy (NEP) & CBCS Syllabi
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Official approved model curriculum and scheme of examination for all Under-Graduate & Post-Graduate courses.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Faculty of Science — M.Sc & B.Sc (NEP Regulations)', size: '2.4 MB PDF' },
                { title: 'Faculty of Arts — M.A & B.A Curriculum (NEP Regulations)', size: '3.1 MB PDF' },
                { title: 'Faculty of Commerce & Management — M.Com, MBA, B.Com, BBA', size: '1.8 MB PDF' },
                { title: 'Faculty of Education — M.Ed & B.Ed Semester Curricula', size: '1.2 MB PDF' },
                { title: 'Faculty of Law — 5-Year Integrated B.A. LL.B & LL.M Schemes', size: '1.5 MB PDF' },
                { title: 'Faculty of Engineering (UVCE/BU) — M.Tech & B.Tech Schemes', size: '4.2 MB PDF' },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{s.title}</h4>
                    <p className="text-[11px] text-slate-500 font-mono">{s.size}</p>
                  </div>
                  <button
                    onClick={() => alert(`Downloading ${s.title}`)}
                    className="p-2 rounded-lg bg-blue-950 text-white hover:bg-blue-900 shrink-0"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4 text-amber-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ACADEMIC CALENDAR */}
        {activeTab === 'calendar' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Academic Calendar for Year 2026–27
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Semester commencement dates, term breaks, fee deadlines, and scheduled university examination windows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {academicCalendars.map((cal, cIdx) => (
                <div key={cIdx} className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-900 bg-blue-100 px-2.5 py-0.5 rounded">
                      {cal.semester}
                    </span>
                    <span className="text-[11px] text-emerald-600 font-bold">{cal.status}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{cal.title}</h4>

                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span>Term Commencement:</span>
                      <span className="font-semibold text-slate-900">{cal.startDate}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span>Term Conclusion:</span>
                      <span className="font-semibold text-slate-900">{cal.endDate}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>Exams Commence:</span>
                      <span className="font-semibold text-blue-900">{cal.examStartDate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
