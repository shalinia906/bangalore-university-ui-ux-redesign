import React, { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { cmsKeys, loadRows, type ChairCmsRow } from '../data/simpleCms';

export const defaultChairRows:ChairCmsRow[]=[
['ECONOMICS','Dr. Basavaraj Shanmukappa Benni','Professor & Chairman','24.04.2025 to next two years'],
['ENGLISH','Dr. M. Shobha','Professor & Chairperson','28.09.2024 for a period of two years.'],
['HINDI','Dr. Shekhar','Professor & Chairman','From 1.08.2025 for a period of two years'],
['HISTORY','Dr. S. Nagarathanamma','Senior Professor & Chairperson','From 1.08.2025 for a period of two years'],
['JOURNALISM & MASS COMMUNICATION','Dr. B.Shailashree','Professor & Chairperson','10.04.2023 to 09.04.2025'],
['KANNADA','Dr. H. Shashikala','Professor & Chairman','05.03.2026 to 04.03.2028'],
['PERFORMING ARTS','Dr.Hamsini Nagendra','Professor & Chairperson','From 01.04.2025 for a period of next two years'],
['PHILOSOPHY','Dr. Dominic D','Professor, Dept. Kannada Studies','20.11.2025 to UFO'],
['POLITICAL SCIENCE','Dr. Veena Devi','Professor & Chairperson','01.04.2025 To next two years'],
['RURAL DEVELOPMENT','Dean, Faculty of Arts','Co-ordinator','02.02.2023 to UFO'],
['SANSKRIT','Dr. C. Shivaraju','Professor & Co-ordinator','06.11.2024 for a period of two years.'],
['SOCIAL WORK','Dr. Veda C V','Assistant Professor & Coordinator','01.05.2023 to 30.04.2025'],
['SOCIOLOGY','Dr. Sudha Kakhote','Professor & Chairperson','From 29.07.2025 for a period of two years'],
['TELUGU','Dr. D. K. Prabhakar','Assistant Professor & Chairperson','From 1.09.2025 for a period of two years'],
['URDU','Dr. P. Anupama','Assistant Professor & Coordinator','10.01.2020 to UFO'],
['VISUAL ARTS','Dean, Faculty of Arts','Coordinator','UFO'],
['WOMEN STUDIES','Dean, Faculty of Arts','Coordinator','UFO'],
['APPLIED GENETICS','Dr. D.Usha Anandi','Senior Professor & Coordinator','From 1.12.2023 till 30.11.2025'],
['APPAREL TECHNOLOGY & MANAGEMENT','Dr. R. Vidhya','Assistant Professor & Coordinator','21.10.2023 to 20.10.2025'],
['BIO -CHEMISTRY','Dr. K.S.Chandrashekhariah','Professor & Chairman','13.08.2026 to 12.08.2028'],
['BOTANY','Dr. T.G Umesh','Professor & Chairman','01.07.2025 for a period of two years.'],
['CHEMISTRY','Dr. G.Krishnamurthy','Professor & Chairman','11.05.2026 to 10.05.2028'],
['COMPUTER SCIENCE & APPLICATIONS','Dr. M. T.Somashekar','Professor & Coordinator','08.10.2026 to 07.10.2028'],
['ELECTRONIC MEDIA','Dr. Vahini','Associate Professor & Coordinator','15.04.2025 to 14.04.2027'],
['ELECTRONIC SCIENCE','Dr. H.M.Mahesh','Professor & Chairman','16.08.2026 to 15.08.2028'],
['ENVIRONMENTAL SCIENCE','Dr. B. C. Nagaraju','Professor & Chairman','01.04.2025 to 31.03.2027'],
['GEOGRAPHY','Dr. Ashok D. Hanjagi','Senior Professor & Chairman','From 29.07.2025 for a period of two years'],
['GEOLOGY','Dr.P. C. Nagesh','Professor & Chairman','01.03.2025 to 28.02.2027'],
['LIBRARY & INFORMATION SCIENCE','Dr. Ramesha','Senior Professor & Chairman','From 1.10.2025 for a period of two years'],
['MATHEMATICS','Dr. B. Chelavaraju','Professor & Chairman','24.04.2025 to 23.04.2027'],
['MICROBIOLOGY , BIO- TECHNOLOGY & FOOD TECHNOLOGY','Dr. M Shreepriya','Professor & Chairman','05.03.2026 to 04.03.2028'],
['MOLECULAR BIOLOGY','Dr.H. R. Raveesha','Professor & Coordinator','11.10.2021 to 10.10.2023'],
['PHYSICS','Dr. B. Eraiah','Professor & Chairman','10.02.2025 to 09.02.2027'],
['PSYCHOLOGY','Dr. Sreenivas. M','Professor & Chairman','01.04.2025 to 31.03.2027'],
['PSYCHOLOGICAL COUNSELLING','Dr. Sreenivas. M','Professor & Coordinator','—'],
['LIFE SCIENCE','Dr.M.Shivashankar','Professor & Chairman','05.03.2026 To 30.11.2027'],
['STATISTICS','Dr. Parameshwar V. Pandit','Senior Professor & Chairman','01.11.2023 to 30.10.2025'],
['ZOOLOGY','Dr. B.P Harini','Senior Professor & Chairperson','From 1.06.2026 till 31.05.2028'],
['CBSMS','Dr. Y. Nagaraju','Professor & Chairman','From 29.07.2025 for a period of two years'],
['COMMERCE','Dr. K. Nirmala','Professor & Chairperson','01.04.2025 to 31.03.2027'],
['EDUCATION','Dr. M.C Yariswamy','Professor & Chairperson','31.10.2026 to 30.10.2028'],
['PHYSICAL EDUCATION','Dr. P. C. Krishnaswamy','Senior Professor & Chairman','From 29.07.2025 for a period of two years'],
['LAW','Dr.N.Satish Gowda','Professor & Chairman','09.10.2024 for a period of two years'],
['YOGA STUDIES','Prof. S N Susheela','Professor & Co-ordinator','24.01.2023 To UFO'],
].map(([department,name,designation,tenure],i)=>({id:`chair-${i+1}`,department,name,designation,tenure}));

export const ChairpersonCoordinatorPage:React.FC<{onNavigate:(p:string)=>void}>=({onNavigate})=>{
 const [q,setQ]=useState('');
 const [rows,setRows]=useState<ChairCmsRow[]>(()=>loadRows(cmsKeys.CHAIR,defaultChairRows));
 React.useEffect(()=>{const f=()=>setRows(loadRows(cmsKeys.CHAIR,defaultChairRows));window.addEventListener('bu-cms-change',f);window.addEventListener('storage',f);return()=>{window.removeEventListener('bu-cms-change',f);window.removeEventListener('storage',f)}},[]);
 const filtered=useMemo(()=>rows.filter(r=>Object.values(r).some(v=>v.toLowerCase().includes(q.toLowerCase()))),[q]);
 return <div className="institutional-page min-h-screen bg-slate-50">
  <Breadcrumb items={[{label:'Administrators',href:'/official/administration'},{label:'Chairperson Coordinator'}]} onNavigate={onNavigate}/>
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
   <header className="bg-blue-950 text-white border-b-4 border-amber-400 p-6 sm:p-8 mb-7">
    <div className="flex items-center gap-4"><div className="w-12 h-12 bg-amber-400 text-blue-950 grid place-items-center"><Users/></div><div><p className="text-xs font-bold uppercase tracking-widest text-amber-300">Bangalore University</p><h1 className="text-3xl sm:text-4xl font-display font-bold mt-1">Chairperson Coordinator</h1><p className="text-blue-100 mt-1">Department / Centre academic leadership directory</p></div></div>
   </header>
   <section className="bg-white border border-slate-200 shadow-sm">
    <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><h2 className="text-xl font-bold text-blue-950">Chairpersons & Coordinators</h2><p className="text-sm text-slate-600 mt-1">{rows.length} departments and centres</p></div><label className="relative block sm:w-80"><Search className="absolute left-3 top-3 w-4 h-4 text-slate-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search department or name" className="w-full border border-slate-300 pl-10 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-amber-400"/></label></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[900px] border-collapse"><thead><tr className="bg-blue-950 text-white text-left"><th className="p-4">Department / Centre</th><th className="p-4">Name</th><th className="p-4">Designation</th><th className="p-4">Tenure</th></tr></thead><tbody>{filtered.map((r,i)=><tr key={r.department} className={i%2?'bg-slate-50':'bg-white'}><td className="p-4 border-b border-slate-200 font-bold text-blue-950">{r.department}</td><td className="p-4 border-b border-slate-200 text-slate-800">{r.name}</td><td className="p-4 border-b border-slate-200 text-slate-700">{r.designation}</td><td className="p-4 border-b border-slate-200 text-slate-700">{r.tenure}</td></tr>)}</tbody></table></div>
   </section>
  </main>
 </div>
};
