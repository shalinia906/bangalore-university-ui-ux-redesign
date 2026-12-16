import React from 'react';
import { ArrowUpRight, Award, BarChart3, ExternalLink, FileText, Trophy } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';

interface NIRFPageProps { onNavigate: (path: string) => void; }

const officialBU = 'https://bangaloreuniversity.karnataka.gov.in/en';
const nirfUniversity2025 = 'https://www.nirfindia.org/Rankings/2025/UniversityRanking.html';
const nirfStatePublic2025 = 'https://www.nirfindia.org/Rankings/2025/STATEPUBLICUNIVERSITYRanking.html';
const nirfUniversity2024 = 'https://www.nirfindia.org/Rankings/2024/UniversityRanking.html';
const nirfStatePublic2024 = 'https://www.nirfindia.org/Rankings/2024/STATEPUBLICUNIVERSITYRanking.html';

const NIRFPage: React.FC<NIRFPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'NIRF' }]} onNavigate={onNavigate} />

      <section className="bg-[#062e5a] text-white border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="flex items-center gap-3 text-amber-300 text-sm font-semibold tracking-wide uppercase">
            <Award className="w-5 h-5" /> National Institutional Ranking Framework
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-serif font-bold">NIRF — Bangalore University</h1>
          <p className="mt-4 max-w-3xl text-blue-100 text-lg leading-8">
            Official ranking information and institutional NIRF resources for Bangalore University, presented in the university website's modern interface.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        <section className="grid md:grid-cols-3 gap-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <Trophy className="w-7 h-7 text-amber-500" />
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">NIRF 2025 · University</p>
            <div className="mt-2 text-4xl font-bold text-[#062e5a]">#65</div>
            <p className="mt-1 text-slate-600">Score: <strong>50.72 / 100</strong></p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <BarChart3 className="w-7 h-7 text-amber-500" />
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">NIRF 2025 · State Public University</p>
            <div className="mt-2 text-4xl font-bold text-[#062e5a]">#26</div>
            <p className="mt-1 text-slate-600">Score: <strong>57.04 / 100</strong></p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <FileText className="w-7 h-7 text-amber-500" />
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">Institute ID</p>
            <div className="mt-2 text-2xl font-bold text-[#062e5a]">IR-O-U-0215</div>
            <p className="mt-1 text-slate-600">Bangalore University · Bengaluru, Karnataka</p>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-serif font-bold text-[#062e5a]">Institute Data for NIRF</h2>
              <p className="mt-1 text-slate-600">Access the official NIRF ranking and institutional data sources.</p>
            </div>
            <FileText className="hidden sm:block w-8 h-8 text-amber-500" />
          </div>
          <div className="p-6 grid md:grid-cols-2 gap-4">
            <a href={nirfUniversity2025} target="_blank" rel="noreferrer" className="group rounded-xl border border-slate-200 p-5 hover:border-amber-400 hover:bg-amber-50 transition">
              <div className="flex justify-between gap-4"><div><h3 className="font-bold text-[#062e5a]">India Rankings 2025 — University</h3><p className="text-sm text-slate-600 mt-2">Bangalore University: Rank 65 · Score 50.72</p></div><ArrowUpRight className="w-5 h-5 text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
            </a>
            <a href={nirfStatePublic2025} target="_blank" rel="noreferrer" className="group rounded-xl border border-slate-200 p-5 hover:border-amber-400 hover:bg-amber-50 transition">
              <div className="flex justify-between gap-4"><div><h3 className="font-bold text-[#062e5a]">India Rankings 2025 — State Public University</h3><p className="text-sm text-slate-600 mt-2">Bangalore University: Rank 26 · Score 57.04</p></div><ArrowUpRight className="w-5 h-5 text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
            </a>
            <a href={nirfUniversity2024} target="_blank" rel="noreferrer" className="group rounded-xl border border-slate-200 p-5 hover:border-amber-400 hover:bg-amber-50 transition">
              <div className="flex justify-between gap-4"><div><h3 className="font-bold text-[#062e5a]">India Rankings 2024 — University</h3><p className="text-sm text-slate-600 mt-2">Bangalore University: Rank 81 · Score 47.45</p></div><ArrowUpRight className="w-5 h-5 text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
            </a>
            <a href={nirfStatePublic2024} target="_blank" rel="noreferrer" className="group rounded-xl border border-slate-200 p-5 hover:border-amber-400 hover:bg-amber-50 transition">
              <div className="flex justify-between gap-4"><div><h3 className="font-bold text-[#062e5a]">India Rankings 2024 — State Public University</h3><p className="text-sm text-slate-600 mt-2">Bangalore University: Rank 24 · Score 55.59</p></div><ArrowUpRight className="w-5 h-5 text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
            </a>
          </div>
        </section>

        <section className="bg-[#eef5fb] border border-blue-100 rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-serif font-bold text-[#062e5a]">Official Bangalore University resources</h2>
          <p className="mt-3 text-slate-700 leading-7">
            The original Bangalore University portal lists NIRF under its important links and provides an “Institute Data for NIRF” entry. The redesign keeps that same destination concept while making the information easier to find and use.
          </p>
          <a href={officialBU} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-5 px-5 py-3 rounded-lg bg-[#062e5a] text-white font-semibold hover:bg-[#0a417c] transition">
            Open official Bangalore University website <ExternalLink className="w-4 h-4" />
          </a>
        </section>
      </main>
    </div>
  );
};

export { NIRFPage };
