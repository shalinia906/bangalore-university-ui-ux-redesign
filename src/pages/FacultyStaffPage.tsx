import React, { useMemo, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { departmentProfiles } from '../data/departmentProfiles';
import { universityDepartments } from '../data/academics';
import { statutoryOfficers } from '../data/administration';
import { GraduationCap, Landmark, UserRound } from 'lucide-react';

export const FacultyStaffPage: React.FC<{onNavigate:(path:string)=>void}> = ({onNavigate}) => {
  const [tab,setTab]=useState<'teaching'|'administrators'>('teaching');
  const groups=useMemo(()=>universityDepartments.map(d=>({department:d, faculty:(departmentProfiles[d.id]?.faculty || []) as any[]})).filter(g=>g.faculty.length),[]);
  return <div className="institutional-page bg-slate-50 min-h-screen">
    <Breadcrumb items={[{label:'Home',href:'/'},{label:'Faculty and Staff'}]} onNavigate={onNavigate}/>
    <section className="bg-blue-950 text-white py-10 px-4"><div className="max-w-7xl mx-auto"><p className="text-amber-300 font-bold uppercase tracking-widest text-xs">Bangalore University Directory</p><h1 className="text-3xl sm:text-4xl font-display font-bold mt-2">Faculty and Staff</h1><p className="mt-3 text-slate-200">Browse teaching faculty department-wise or view University administrators.</p></div></section>
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-2 gap-3 max-w-xl mb-8">
        <button onClick={()=>setTab('teaching')} className={`p-4 border font-bold flex items-center justify-center gap-2 ${tab==='teaching'?'bg-blue-950 text-white border-blue-950':'bg-white text-blue-950 border-slate-200'}`}><GraduationCap className="w-5 h-5"/>Teaching</button>
        <button onClick={()=>setTab('administrators')} className={`p-4 border font-bold flex items-center justify-center gap-2 ${tab==='administrators'?'bg-blue-950 text-white border-blue-950':'bg-white text-blue-950 border-slate-200'}`}><Landmark className="w-5 h-5"/>Administrators</button>
      </div>
      {tab==='teaching' ? <div className="space-y-8">{groups.map(({department,faculty})=><section key={department.id} className="bg-white border border-slate-200 p-5 sm:p-7"><h2 className="text-xl font-bold text-blue-950 border-l-4 border-amber-400 pl-3">{department.name}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">{faculty.map((f:any[],i:number)=>{const [name,qualification,designation,specialization,,image]=f;return <article key={name+i} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50"><div className="h-56 bg-slate-100 flex items-center justify-center">{image?<img src={image} alt={name} className="w-full h-full object-cover object-top"/>:<UserRound className="w-16 h-16 text-slate-300"/>}</div><div className="p-4"><h3 className="font-bold text-blue-950">{name}</h3><p className="font-semibold text-amber-700 mt-1">{designation}</p>{qualification&&<p className="text-sm text-slate-600 mt-1">{qualification}</p>}{specialization&&<p className="text-sm text-slate-600 mt-2">{specialization}</p>}</div></article>})}</div></section>)}</div> : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{statutoryOfficers.map(o=><article key={o.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden"><div className="h-64 bg-slate-100"><img src={o.image} alt={o.name} className="w-full h-full object-cover object-top"/></div><div className="p-5"><h2 className="font-bold text-lg text-blue-950">{o.name}</h2><p className="font-bold text-amber-700">{o.designation}</p>{o.officeAddress&&<p className="text-sm text-slate-600 mt-2">{o.officeAddress}</p>}</div></article>)}</div>}
    </div>
  </div>
}
