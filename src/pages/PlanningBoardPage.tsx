import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { cmsKeys, useCmsRows, type CommitteeCmsRow } from '../data/simpleCms';

const Accordion:React.FC<{title:string;children:React.ReactNode;openDefault?:boolean}>=({title,children,openDefault=true})=>{
 const [open,setOpen]=useState(openDefault);
 return <section className="border border-blue-200 bg-white overflow-hidden">
  <button type="button" onClick={()=>setOpen(v=>!v)} className="w-full flex items-center gap-3 bg-blue-900 text-white px-5 py-4 text-left font-bold text-lg" aria-expanded={open}>{open?<ChevronUp className="w-5 h-5"/>:<ChevronDown className="w-5 h-5"/>}{title}</button>
  {open&&<div className="p-5 sm:p-6 text-slate-700 leading-8">{children}</div>}
 </section>
}
export const PlanningBoardPage:React.FC<{onNavigate:(p:string)=>void}>=({onNavigate})=>{
 const rows=useCmsRows<CommitteeCmsRow>(cmsKeys.PLANNING_BOARD,[]);
 return <div className="institutional-page min-h-screen bg-slate-50">
  <Breadcrumb items={[{label:'Authorities',href:'/official/authorities'},{label:'Planning Board'}]} onNavigate={onNavigate}/>
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
   <header className="bg-white border border-slate-200 p-6 sm:p-8 mb-7"><p className="text-xs font-bold uppercase tracking-widest text-amber-700">Authority</p><h1 className="text-3xl sm:text-4xl font-display font-bold text-blue-950 mt-2">Planning Board</h1><p className="mt-3 text-slate-600">Chairman and members of the Bangalore University Planning Board.</p></header>
   <div className="space-y-3">
    <Accordion title="Chairman"><p className="font-semibold text-blue-950">The Vice-Chancellor</p><p>Bangalore University</p><p>Jnana Bharathi Campus, Bengaluru – 560056.</p></Accordion>
    <Accordion title="Members"><div className="space-y-5">{rows.length?rows.map((r,i)=><article key={r.id} className="border-b border-slate-200 pb-4 last:border-0"><p className="font-bold text-blue-950">{i+1}. {r.name}</p>{r.designation&&<p>{r.designation}</p>}{r.details&&<p>{r.details}</p>}</article>):<p className="text-slate-600">Member details can be maintained by the authorised administrator through the Planning Board management section.</p>}</div></Accordion>
   </div>
  </main>
 </div>
}
