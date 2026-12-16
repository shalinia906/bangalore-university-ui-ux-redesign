import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Building2, Search, UserRound } from 'lucide-react';

type Officer = {
  unit: string;
  position: string;
  name?: string;
  designation?: string;
  tenure?: string;
};

const officers: Officer[] = [
  { unit: 'University College of Physical Education', position: 'Principal (i/c)', name: 'Prof. P.C. Krishnaswamy', designation: 'Professor, Physical Education' },
  { unit: 'U.V.C.E.', position: 'Principal (i/c)', name: 'Prof. H.N. Ramesh', designation: 'Professor, Department of Civil Engineering, UVCE' },
  { unit: 'University Law College', position: 'Principal (I/C)', name: 'Prof. N. Dasharath', designation: 'Professor, University Law College' },
  { unit: 'Allampalli Venkataram Labor Research Chair', position: 'Director', name: 'Prof. V Sudesh', designation: 'Professor, University Law College', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Backward Class Cell (OBC)', position: 'Special Officer', name: 'Dr. Chittaiah Pujar.K.', designation: 'Assistant Professor, Centre for Kannada Studies', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Basavalingappa Study Center', position: 'Coordinator', name: 'Prof. T H Murthy', designation: 'Professor, Centre for Rural Development', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Biopark', position: 'Co-ordinator', name: 'Dr. S T Girisha', designation: 'Associate Professor, Dept. of MBBT', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Center for Gandian Studies', position: 'Director', name: 'Prof. B.N.Sreekeerthy', designation: 'Professor, Dept. of English', tenure: 'From 29.08.2023 to UFO' },
  { unit: 'Center for Skill Development', position: 'Director', name: 'Prof. K Nirmala', designation: 'Professor, Dept. of Commerce' },
  { unit: 'Central Placement Cell', position: 'Director', name: 'Prof. Sudeshna Mukherjee', designation: 'Professor, Dept. of Women Studies' },
  { unit: 'College Developmental Council', position: 'Director', name: 'Prof. C. Nagabhushan', designation: 'Professor, Centre for Kannada Studies', tenure: 'From 29.08.2023 to UFO' },
  { unit: 'Cultural Programme', position: 'Co-ordinator (I/c)', name: 'Dr. K. Ramakrishnaiah', designation: 'Professor, Dept. of Performing Arts', tenure: 'From 22.05.2018 to UFO' },
  { unit: 'Directorate of Correspondance Courses & Distance Education', position: 'Director', name: 'Dr. Muralidhara B L', designation: 'Senior Professor, Dept of Computer Applications' },
  { unit: 'Directorate Students’ Welfare (DSW)', position: 'Director (i/c)', name: 'Dr. K. G. Jayarama Naik', designation: 'Professor, Dept. of Library & Information Science.', tenure: 'From 12.07.2024 to UFO' },
  { unit: 'Directorate of Physical Education (i/c)', position: 'Director', name: 'Prof. P.C. Krishnaswamy', designation: 'Professor, Univ. Col. of Physical Education', tenure: 'From 22.06.2022 to UFO' },
  { unit: 'Dr. B. R. Ambedkar Study and Research Centre', position: 'Director', name: 'Prof. C.B. Honnu Siddartha', designation: 'Professor, Center for Kannada Studies', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Examination Branch', position: 'Special Officer' },
  { unit: 'History Museum', position: 'Co-ordinator', name: 'Prof. S. Nagarathnamma', designation: 'Professor, Dept of History', tenure: 'From 18.06.2019 to UFO' },
  { unit: 'Internal Quality Assurance Cell (IQAC)', position: 'Director', name: 'Dr. K.L. Prakash', designation: 'Professor, Dept of Environmental Science', tenure: 'From 23.09.2026 to UFO' },
  { unit: 'International Centre', position: 'Director', name: 'Prof. M Hanumanthappa', designation: 'Professor, Dept. of MCA' },
  { unit: 'IT Center', position: 'Director', name: 'Dr. Somashekhara.M.T', designation: 'Professor, Dept of MCA', tenure: 'From 20.01.2025 to UFO' },
  { unit: 'Jagajeevan Ram Study Centre', position: 'Director', name: 'Prof. Gangadhara B', designation: 'Professor, Centre for Kannada Studies', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Minority Cell', position: 'Co-ordinator', name: 'Prof. Mahaboob Basha P', designation: 'Professor, Dept. of Zoology' },
  { unit: 'Nadaprabhu Kempegowda Centre for Humanities & Social Sciences', position: 'Director', name: 'Dr.Puttaswamaiah S', designation: 'Associate Professor Dept.of Economics', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'NSS Programme', position: 'Coordinator', name: 'Prof. H R Raveesha', designation: 'Professor, Dept of Botany', tenure: 'From 04.01.2022 to UFO' },
  { unit: 'PG Centre, Ramanagara', position: 'Director', name: 'Prof. D. Dominic', designation: 'Professor, Centre for Kannada Studies', tenure: 'From 01.01.2024 to UFO' },
  { unit: 'Planning, Monitoring & Evaluation Board (PMEB)', position: 'Director (i/c)', name: 'Prof. Ashok D Hanjagi', designation: 'Professor, Dept of Geography', tenure: 'From 29.08.2023 to UFO' },
  { unit: 'Prasaranga and Printing Press', position: 'Director', name: 'Prof. C.Nagabhushan', designation: 'Professor, Centre for Kannada Studies', tenure: 'From 30.10.2024 to UFO' },
  { unit: 'Pre-Examination Coaching Centre', position: 'Director' },
  { unit: 'PWD & Equal Opportunity Cell', position: 'Director', name: 'Dr. Rajeshwari R', designation: 'Assistant Professor Dept. of Electronic Media', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'SC/ST Cell', position: 'Special Officer', name: 'Prof. P. C. Nagesh', designation: 'Professor, Department of Geology', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Sexual Harassment Preventive Cell', position: 'Co-Ordinator', name: 'Dr. K. S.Vijayalakshmi', designation: 'Professor, Dept. of History' },
  { unit: 'UGC - HRDC', position: 'Director' },
  { unit: 'UGC-Online Student Grievance Portal', position: 'Nodal Officer' },
  { unit: 'Yoga Centre', position: 'Director', name: 'Prof. S N Susheela', designation: 'Professor, Dept. of Performing Arts', tenure: 'From 24.01.2023 to UFO' },
  { unit: 'Intellectual Property Rights Cell (IPR)', position: '', name: 'Dr. G.Krishnamurthy', designation: 'Professor Dept.of Chemistry', tenure: 'From 20.03.2025 U.F.O' },
];

export const OfficersDirectoryPage: React.FC<{onNavigate:(p:string)=>void}> = ({onNavigate}) => {
  const [query, setQuery] = React.useState('');
  const filtered = officers.filter((o) => `${o.unit} ${o.position} ${o.name ?? ''} ${o.designation ?? ''}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="institutional-page min-h-screen bg-slate-50">
      <Breadcrumb items={[{label:'Administrators',href:'/administration'},{label:'Principals, Directors & Other Officers'}]} onNavigate={onNavigate}/>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <header className="bg-white border border-slate-200 p-6 sm:p-8 mb-7">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Administration</p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-blue-950 mt-2">Principals, Directors &amp; Other Officers</h1>
          <p className="mt-3 max-w-4xl text-slate-600 leading-7">University colleges, centres, directorates and other administrative offices</p>
        </header>

        <section className="bg-white border border-slate-200">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-blue-950">University Officers Directory</h2>
              <p className="text-sm text-slate-600 mt-1">College / Centre &amp; Position · Name · Designation &amp; Department</p>
            </div>
            <label className="relative block md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search directory" className="w-full border border-slate-300 rounded-md py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800" />
            </label>
          </div>

          <div className="hidden lg:grid grid-cols-[1.25fr_.9fr_1.2fr] bg-blue-950 text-white text-sm font-bold uppercase tracking-wide">
            <div className="px-5 py-4">College / Centre &amp; Position</div>
            <div className="px-5 py-4 border-l border-white/20">Name</div>
            <div className="px-5 py-4 border-l border-white/20">Designation &amp; Department</div>
          </div>

          <div className="divide-y divide-slate-200">
            {filtered.map((o, i) => (
              <article key={`${o.unit}-${i}`} className="grid lg:grid-cols-[1.25fr_.9fr_1.2fr] hover:bg-slate-50 transition-colors">
                <div className="px-5 py-5">
                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-900 grid place-items-center shrink-0"><Building2 className="w-4 h-4"/></div>
                    <div><h3 className="font-bold text-slate-900">{o.unit}</h3>{o.position && <p className="text-amber-700 font-semibold mt-1">{o.position}</p>}</div>
                  </div>
                </div>
                <div className="px-5 py-5 lg:border-l border-slate-200">
                  <p className="lg:hidden text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">Name</p>
                  {o.name ? <p className="font-semibold text-blue-950 flex gap-2 items-start"><UserRound className="w-4 h-4 mt-1 shrink-0"/>{o.name}</p> : <span className="text-slate-400">—</span>}
                </div>
                <div className="px-5 py-5 lg:border-l border-slate-200">
                  <p className="lg:hidden text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">Designation &amp; Department</p>
                  {o.designation ? <p className="text-slate-700">{o.designation}</p> : <span className="text-slate-400">—</span>}
                  {o.tenure && <p className="text-sm font-semibold text-slate-500 mt-2">{o.tenure}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
