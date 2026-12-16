import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Download, FileText, Landmark, Search } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { cmsKeys, useCmsRows, type DocumentCmsRow } from '../data/simpleCms';
import { affiliatedColleges2025 } from '../data/affiliatedColleges2025';
import y2020 from '../assets/affiliated-colleges/affiliated-colleges-2020-21.pdf?url';
import y2021 from '../assets/affiliated-colleges/affiliated-colleges-2021-22.pdf?url';
import y2022 from '../assets/affiliated-colleges/affiliated-colleges-2022-23.pdf?url';
import y2023 from '../assets/affiliated-colleges/affiliated-colleges-2023-24.pdf?url';
import y2025 from '../assets/affiliated-colleges/affiliated-colleges-2025-26.pdf?url';

const defaultDocs:DocumentCmsRow[] = [
 {id:'aff-2025',year:'2025–26',title:'College-wise information — Academic Year 2025–26',url:y2025},
 {id:'aff-2023',year:'2023–24',title:'List of Colleges Affiliated to Bangalore University — 2023–24',url:y2023},
 {id:'aff-2022',year:'2022–23',title:'List of Colleges Affiliated to Bangalore University — 2022–23',url:y2022},
 {id:'aff-2021',year:'2021–22',title:'List of Colleges Affiliated to Bangalore University — 2021–22',url:y2021},
 {id:'aff-2020',year:'2020–21',title:'List of Colleges Affiliated to Bangalore University — 2020–21',url:y2020},
];
const categoryOrder=['Government College','Aided College','Private College','Main Campus College','University Institutes'];
const pretty=(s:string)=>s==='Private College'?'Private / Self-Financing Colleges':s==='Aided College'?'Aided Colleges':s==='Government College'?'Government Colleges':s==='Main Campus College'?'Main Campus College':s;

export const AffiliatedCollegesPage:React.FC<{onNavigate:(p:string)=>void}> = ({onNavigate}) => {
 const docs=useCmsRows(cmsKeys.AFFILIATED,defaultDocs);
 const [query,setQuery]=useState('');
 const [open,setOpen]=useState<Record<string,boolean>>({'Government College':true,'Aided College':true,'Private College':true,'Main Campus College':true,'University Institutes':true});
 const groups=useMemo(()=>categoryOrder.map(type=>({type,rows:affiliatedColleges2025.filter(c=>c.type===type && (!query || `${c.name} ${c.address} ${c.taluk} ${c.district} ${c.code}`.toLowerCase().includes(query.toLowerCase())))})).filter(g=>g.rows.length),[query]);
 return <div className="institutional-page min-h-screen bg-slate-50">
  <Breadcrumb items={[{label:'Academics',href:'/academics'},{label:'Affiliated Colleges'}]} onNavigate={onNavigate}/>
  <div className="official-page-hero"><div><div className="official-page-kicker"><Landmark className="w-4 h-4"/> Bangalore University</div><h1>Affiliated Colleges</h1><p>College directory and official academic-year affiliation documents</p></div></div>
  <main className="affiliated-layout">
   <aside className="affiliated-pdf-sidebar">
    <h2>Official PDF Lists</h2><p>Academic-year affiliation documents</p>
    <div className="affiliated-pdf-list">{docs.map(d=><a key={d.id} href={d.url} target="_blank" rel="noreferrer"><FileText/><span><b>{d.year}</b><small>{d.title}</small></span><Download/></a>)}</div>
   </aside>
   <section className="affiliated-directory">
    <div className="affiliated-directory-head"><div><h2>Affiliated Colleges</h2><p>Academic Year 2025–26 • Bangalore University</p></div><div className="affiliated-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search college, place or code"/></div></div>
    {groups.map(g=><div className="college-category" key={g.type}>
      <button className="college-category-head" onClick={()=>setOpen(v=>({...v,[g.type]:!v[g.type]}))} aria-expanded={!!open[g.type]}><span>{pretty(g.type)} <b>({g.rows.length})</b></span>{open[g.type]?<ChevronUp/>:<ChevronDown/>}</button>
      {open[g.type]&&<div className="college-list">{g.rows.map(c=><div className="college-row" key={c.code}><span className="college-no">{c.sl}.</span><div><strong>{c.name}</strong><small>{[c.address,c.taluk,c.district].filter(Boolean).join(' • ')}</small></div><span className="college-code">{c.code}</span></div>)}</div>}
    </div>)}
    {!groups.length&&<div className="college-empty">No colleges match your search.</div>}
    <p className="college-source-note">Directory shown from the bundled official Bangalore University 2025–26 college-wise information PDF. Use the PDF panel for the original document and previous academic years.</p>
   </section>
  </main>
 </div>;
};
