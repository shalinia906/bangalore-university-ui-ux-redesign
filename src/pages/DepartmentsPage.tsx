import React, { useMemo, useState } from 'react';
import { Search, Building2, ArrowRight } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { universityDepartments } from '../data/academics';
import { getCustomDepartments, getDepartmentOverrides } from '../data/customDepartments';

interface Props { onNavigate: (path: string) => void; }

type DirectoryDepartment = { id:string; name:string; faculty?:string };
const displayName=(name:string)=>name.replace(/^Department of\s+/i,'').trim();

export const DepartmentsPage: React.FC<Props> = ({ onNavigate }) => {
  const [query,setQuery]=useState('');
  const departments=useMemo<DirectoryDepartment[]>(()=>{
    const overrides=getDepartmentOverrides();
    const builtIn=universityDepartments.map(d=>({id:d.id,name:overrides[d.id]?.name||d.name,faculty:overrides[d.id]?.faculty||d.faculty}));
    const custom=getCustomDepartments().map(d=>({id:d.id,name:d.name,faculty:d.faculty}));

    // De-duplicate by department identity as well as id. This removes old
    // browser-saved aliases such as "Apparel Technology" when the canonical
    // department is "Apparel Technology & Management".
    const canonicalName=(name:string)=>{
      const n=displayName(name)
        .toLowerCase()
        .replace(/&/g,' and ')
        .replace(/\bdepartment\b/g,' ')
        .replace(/[^a-z0-9]+/g,' ')
        .trim()
        .replace(/\s+/g,' ');
      const aliases:Record<string,string>={
        'apparel technology':'apparel technology and management',
        'computer applications':'computer science and applications',
        'computer application':'computer science and applications'
      };
      return aliases[n]||n;
    };

    const builtInNames=new Set(builtIn.map(d=>canonicalName(d.name)));
    const seenIds=new Set<string>();
    const seenNames=new Set<string>();
    const all=[...builtIn,...custom.filter(d=>!builtInNames.has(canonicalName(d.name)))];

    return all.filter(d=>{
      const key=canonicalName(d.name);
      if(seenIds.has(d.id)||seenNames.has(key)) return false;
      seenIds.add(d.id);
      seenNames.add(key);
      return true;
    }).sort((a,b)=>displayName(a.name).localeCompare(displayName(b.name),undefined,{sensitivity:'base'}));
  },[]);
  const visible=departments.filter(d=>`${d.name} ${d.faculty||''}`.toLowerCase().includes(query.trim().toLowerCase()));
  const grouped=visible.reduce<Record<string,DirectoryDepartment[]>>((acc,d)=>{const letter=(displayName(d.name)[0]||'#').toUpperCase();(acc[letter]??=[]).push(d);return acc;},{});
  const letters=Object.keys(grouped).sort();
  return <div className="min-h-screen bg-white">
    <Breadcrumb items={[{label:'Academics',href:'/academics'},{label:'Departments'}]} onNavigate={onNavigate}/>
    <section className="border-b border-sky-100 bg-gradient-to-b from-sky-50 to-white">
      <div className="w-full px-7 sm:px-8 py-10 text-center">
        <div className="inline-flex items-center gap-2 text-blue-900 font-bold text-sm uppercase tracking-[.18em] mb-3"><Building2 className="w-5 h-5"/> Academics</div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-blue-950">University Departments</h1>
        <p className="mt-3 text-slate-600 max-w-4xl mx-auto">Explore Bangalore University departments in alphabetical order. Select a department to open its academic profile and common department sections.</p>
        <div className="relative max-w-2xl mx-auto mt-6">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search departments..." className="w-full rounded-lg border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-[19px] shadow-sm outline-none focus:border-blue-500"/>
        </div>
      </div>
    </section>
    <main className="w-full px-7 sm:px-8 py-10">
      {letters.length===0?<div className="py-16 text-center text-[19px] text-slate-500">No departments match your search.</div>:<div className="space-y-10">{letters.map(letter=><section key={letter}>
        <div className="mb-4 flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#073b72] text-2xl font-bold text-white">{letter}</div><div className="h-px flex-1 bg-slate-200"/></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{grouped[letter].map(d=><button key={d.id} onClick={()=>onNavigate(`/departments/${d.id}`)} className="group overflow-hidden rounded-lg border border-sky-100 bg-sky-50 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex min-h-32 items-center justify-center bg-gradient-to-r from-[#073b72] to-[#1595b5] px-6 py-6 text-center"><h2 className="text-xl font-bold leading-snug text-white">{displayName(d.name)}</h2></div>
          <div className="flex items-center justify-between gap-3 px-5 py-4 text-[19px] font-semibold text-blue-950"><span>Read More</span><ArrowRight className="h-5 w-5 transition group-hover:translate-x-1"/></div>
        </button>)}</div>
      </section>)}</div>}
    </main>
  </div>;
};
