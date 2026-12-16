import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  Award, 
  Search, 
  Download, 
  Calendar, 
  FileCheck, 
  CreditCard, 
  ExternalLink, 
  AlertCircle,
  Clock,
  Printer
} from 'lucide-react';

interface ExaminationPageProps {
  onNavigate: (path: string) => void;
}

export const ExaminationPage: React.FC<ExaminationPageProps> = ({ onNavigate }) => {
  const [regNumber, setRegNumber] = useState('');
  const [course, setCourse] = useState('M.Sc Computer Science');
  const [semester, setSemester] = useState('Semester 3 (CBCS)');
  const [searchResult, setSearchResult] = useState<any | null>(null);
  const [searched, setSearched] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    if (!regNumber.trim()) {
      setSearchResult(null);
      return;
    }

    // Mock realistic marks card result
    setSearchResult({
      regNumber: regNumber.toUpperCase(),
      studentName: 'SUHAS K. RAO',
      course: course,
      semester: semester,
      examMonth: 'January / February 2026',
      college: 'Department of Studies in Computer Science, JB Campus',
      resultStatus: 'FIRST CLASS WITH DISTINCTION (FCD)',
      sgpa: '8.75',
      cgpa: '8.62',
      subjects: [
        { code: 'CS301', name: 'Advanced Algorithms & Design', max: 100, obtained: 84, grade: 'A+' },
        { code: 'CS302', name: 'Cloud Computing & Distributed Systems', max: 100, obtained: 89, grade: 'O' },
        { code: 'CS303', name: 'Machine Learning & Neural Nets', max: 100, obtained: 91, grade: 'O' },
        { code: 'CS304', name: 'Cyber Security & Cryptography', max: 100, obtained: 78, grade: 'A' },
        { code: 'CS305P', name: 'Advanced Computing Lab II', max: 100, obtained: 95, grade: 'O' },
      ],
    });
  };

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Examinations', href: '/examination' }, { label: 'Results & Evaluation' }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <Award className="w-3.5 h-3.5" />
            <span>Office of the Registrar (Evaluation)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Examination Results, Time Tables & Certificates
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Verify semester examination results, download official exam schedules, apply for revaluation, and request DigiLocker verified degree certificates.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Examination"
          items={[{ id: 'overview', label: 'Examination Overview', href: '/examination' }, { id: 'results', label: 'Results', href: '/examination#results' }, { id: 'timetable', label: 'Time Tables', href: '/examination#timetable' }, { id: 'notifications', label: 'Exam Notifications', href: '/notifications?category=Examination' }]}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">
        {/* Results Lookup Card Simulator */}
        <div id="results" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Online Examination Provisional Result Portal
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Results published for PG 1st/3rd Sem (CBCS) & UG 2nd/4th/6th Sem (NEP) 2026.
              </p>
            </div>
            <a
              href="https://uucms.karnataka.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-900 font-bold flex items-center gap-1 hover:underline"
            >
              <span>UUCMS Portal Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <form onSubmit={handleLookup} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Register Number / Roll No:
              </label>
              <input
                type="text"
                value={regNumber}
                onChange={(e) => setRegNumber(e.target.value)}
                placeholder="e.g. 24CS1028"
                className="w-full px-3 py-2 text-xs uppercase bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white focus:border-blue-600 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Course / Discipline:
              </label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white"
              >
                <option>M.Sc Computer Science</option>
                <option>M.Sc Biotechnology</option>
                <option>M.Com (General)</option>
                <option>MBA (Day/Evening)</option>
                <option>M.A Economics</option>
                <option>B.Sc (NEP Honours)</option>
                <option>B.Com (NEP Honours)</option>
                <option>BCA (NEP Honours)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Semester / Scheme:
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white"
              >
                <option>Semester 1 (CBCS/NEP)</option>
                <option>Semester 2 (CBCS/NEP)</option>
                <option>Semester 3 (CBCS)</option>
                <option>Semester 4 (CBCS)</option>
                <option>Semester 5 / 6 (NEP)</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2 px-4 rounded-lg bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Check Result</span>
              </button>
            </div>
          </form>

          {/* Render Result Statement if Searched */}
          {searchResult && (
            <div className="mt-6 p-6 rounded-2xl bg-slate-50 border border-slate-300 space-y-5 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    PROVISIONAL STATEMENT OF MARKS
                  </h3>
                  <p className="text-xs text-slate-500">
                    BANGALORE UNIVERSITY • EXAMINATION FEB 2026
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs">
                    {searchResult.resultStatus}
                  </span>
                  <button
                    onClick={() => window.print()}
                    className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800"
                    title="Print Result"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 block">Candidate Name:</span>
                  <strong className="text-slate-900">{searchResult.studentName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Register Number:</span>
                  <strong className="text-blue-900 font-mono">{searchResult.regNumber}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Institution / Dept:</span>
                  <strong className="text-slate-900">{searchResult.college}</strong>
                </div>
              </div>

              {/* Marks Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-200 text-slate-800 font-bold border-b border-slate-300">
                      <th className="p-2.5">Paper Code</th>
                      <th className="p-2.5">Subject Title</th>
                      <th className="p-2.5 text-center">Max Marks</th>
                      <th className="p-2.5 text-center">Marks Obtained</th>
                      <th className="p-2.5 text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {searchResult.subjects.map((sub: any, idx: number) => (
                      <tr key={idx} className="hover:bg-white/60">
                        <td className="p-2.5 font-mono text-blue-900 font-bold">{sub.code}</td>
                        <td className="p-2.5 font-medium text-slate-800">{sub.name}</td>
                        <td className="p-2.5 text-center text-slate-600">{sub.max}</td>
                        <td className="p-2.5 text-center font-bold text-slate-900">{sub.obtained}</td>
                        <td className="p-2.5 text-center font-bold text-emerald-700">{sub.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-200/80 font-bold text-slate-900">
                      <td colSpan={3} className="p-2.5 text-right">Semester SGPA:</td>
                      <td className="p-2.5 text-center text-blue-950 font-black">{searchResult.sgpa}</td>
                      <td className="p-2.5 text-center text-emerald-950 font-black">PASS</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <p className="text-[11px] text-slate-500 italic">
                * Note: This is a computer-generated provisional result statement. Official original marks card will be issued by the Registrar (Evaluation) via affiliated colleges.
              </p>
            </div>
          )}

          {searched && !searchResult && (
            <div className="p-6 rounded-xl bg-red-50 text-red-800 text-xs border border-red-200">
              Please enter a valid Register Number.
            </div>
          )}
        </div>

        {/* Examination Time Tables Section */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              Scheduled Examination Time Tables
            </h2>
            <span className="text-xs font-bold text-blue-900">Updated for 2026 Cycle</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'PG CBCS 1st & 3rd Semester Time Table (Feb 2026)', date: 'Published: 12 Jan 2026', size: '1.2 MB PDF' },
              { title: 'UG NEP 2nd, 4th & 6th Semester Time Table (May 2026)', date: 'Published: 18 Jan 2026', size: '2.5 MB PDF' },
              { title: 'B.Ed & M.Ed Annual Examination Schedule 2026', date: 'Published: 24 Jan 2026', size: '850 KB PDF' },
            ].map((tt, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-amber-700 uppercase">{tt.date}</span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{tt.title}</h4>
                </div>
                <button
                  onClick={() => alert(`Downloading ${tt.title}`)}
                  className="w-full py-1.5 rounded-md bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Download Schedule (PDF)</span>
                </button>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
