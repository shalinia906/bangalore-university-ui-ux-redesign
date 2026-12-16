import React from 'react';
import { Building2, Mail, MapPin, Phone, Scale, Users } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { deansOfFaculties, statutoryOfficers, syndicateMembers } from '../data/administration';
import { universityDepartments } from '../data/academics';

type Props={kind:'academic-council'|'finance-committee'|'central-purchase-committee'|'deans'|'chairperson-coordinator'|'principals-directors-other-officers';onNavigate:(p:string)=>void};

const compositionAcademic=[
 'Vice-Chancellor', 'Commissioner for Collegiate Education or nominee', 'Director of Technical Education or nominee',
 'Legislative representatives as provided by the Act', 'Principals of affiliated colleges nominated by the Vice-Chancellor',
 'Representatives from industry, commerce, banking or other professions', 'Professors of University departments',
 'Deans of Faculties', 'Student representatives', 'State Government nominees', 'Librarian', 'Director of Students Welfare',
 'Director of Planning, Monitoring & Evaluation Board', 'Director of College Development Council', 'Director of Physical Education',
 'Registrar (Evaluation)', 'Registrar — Member Secretary'
];
const compositionFinance=[
 'Vice-Chancellor', 'Secretary to Government in charge of Finance Department or nominee',
 'Secretary to Government in charge of Higher Education or nominee', 'Secretary to Government in charge of Planning Department or nominee',
 'One member nominated by the Syndicate', 'One member nominated by the Academic Council', 'Registrar', 'Registrar (Evaluation)',
 'Finance Officer — Member Secretary'
];
const cfg:any={
 'academic-council':{title:'Academic Council',sub:'Principal academic authority',intro:'The Academic Council is constituted under the Karnataka State Universities Act. Its membership brings together University leadership, academic representatives, nominated members and student representation.',composition:compositionAcademic},
 'finance-committee':{title:'Finance Committee',sub:'University financial governance',intro:'The Finance Committee is the statutory body concerned with University financial governance. Its composition is prescribed by the Karnataka State Universities Act.',composition:compositionFinance},
 'central-purchase-committee':{title:'Central Purchase Committee',sub:'Institutional procurement oversight',intro:'The Central Purchase Committee supports the University’s institutional procurement process and consideration of purchases requiring committee scrutiny. Committee nominations and proceedings are maintained through University notifications and records.'},
 'deans':{title:'Deans of Faculties',sub:'Academic leadership',intro:'The Deans provide academic leadership across the University’s faculties and participate in the University’s academic governance.'},
 'chairperson-coordinator':{title:'Chairpersons & Coordinators',sub:'Departments and academic units',intro:'Directory of academic heads and coordinators represented in the current project dataset.'},
 'principals-directors-other-officers':{title:'Principals, Directors & Other Officers',sub:'University and government-linked offices',intro:'Key institutional and ex-officio offices associated with University administration and governance.'}
};
export const AuthorityPage:React.FC<Props>=({kind,onNavigate})=>{
 const c=cfg[kind];
 const officers=syndicateMembers.filter(m=>/Director|Commissioner|Registrar|Secretary/i.test(m.name));
 return <div className="institutional-page min-h-screen bg-slate-50">
  <Breadcrumb items={[{label:'Authorities',href:'/official/authorities'},{label:c.title}]} onNavigate={onNavigate}/>
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
   <header className="bg-white border border-slate-200 p-6 sm:p-8 mb-7">
    <div className="flex gap-4 items-start"><div className="w-12 h-12 bg-blue-950 text-white grid place-items-center"><Scale/></div><div><p className="text-xs font-bold uppercase tracking-widest text-amber-700">Authority</p><h1 className="text-3xl sm:text-4xl font-display font-bold text-blue-950 mt-1">{c.title}</h1><p className="text-blue-700 font-semibold mt-1">{c.sub}</p></div></div>
    <p className="mt-5 text-slate-600 leading-7 max-w-4xl">{c.intro}</p>
   </header>
   {c.composition&&<section className="bg-white border border-slate-200 p-6 sm:p-8 mb-7"><h2 className="text-2xl font-bold text-blue-900">Composition</h2><div className="grid md:grid-cols-2 gap-3 mt-5">{c.composition.map((x:string,i:number)=><div key={x} className="flex gap-3 p-4 bg-slate-50 border border-slate-200"><span className="font-bold text-amber-700">{String(i+1).padStart(2,'0')}</span><span className="text-slate-700">{x}</span></div>)}</div></section>}
   {kind==='central-purchase-committee'&&<section className="grid md:grid-cols-3 gap-4"><Info title="Committee role" text="Provides committee-level scrutiny for institutional purchase and procurement matters."/><Info title="University records" text="Membership, nominations and proceedings are issued through University notifications and administrative records."/><Info title="Procurement governance" text="The page is structured for committee orders, member notifications, meeting records and related documents to be published here."/></section>}
   {kind==='deans'&&<section><h2 className="text-2xl font-bold text-blue-900 mb-5">Faculty Deans</h2><div className="grid md:grid-cols-2 gap-5">{deansOfFaculties.map((d:any)=><article className="bg-white border border-slate-200 p-6" key={d.faculty}><p className="text-xs font-bold uppercase text-amber-700">{d.faculty}</p><h3 className="text-xl font-bold text-blue-900 mt-2">{d.deanName}</h3><p className="text-slate-600 mt-1">{d.dept}</p><p className="mt-4 flex gap-2 items-center text-blue-700"><Mail className="w-4 h-4"/>{d.email}</p></article>)}</div></section>}
   {kind==='chairperson-coordinator'&&<section><h2 className="text-2xl font-bold text-blue-900 mb-5">Academic Heads</h2><div className="grid md:grid-cols-2 gap-5">{universityDepartments.map((d:any)=><article className="bg-white border border-slate-200 p-6" key={d.id}><p className="text-xs font-bold uppercase text-amber-700">{d.faculty}</p><h3 className="text-lg font-bold text-blue-900 mt-2">{d.name}</h3><p className="mt-2 text-slate-700"><b>Chairperson / Head:</b> {d.headOfDepartment}</p><p className="mt-3 text-sm text-slate-600 flex gap-2"><MapPin className="w-4 h-4 shrink-0"/>{d.location}</p><p className="mt-2 text-sm text-blue-700 flex gap-2"><Mail className="w-4 h-4"/>{d.contactEmail}</p></article>)}</div></section>}
   {kind==='principals-directors-other-officers'&&<section><h2 className="text-2xl font-bold text-blue-900 mb-5">Officers & Ex-officio Offices</h2><div className="grid md:grid-cols-2 gap-5">{officers.map((o:any)=><article className="bg-white border border-slate-200 p-6" key={o.id}><div className="flex gap-3"><div className="w-10 h-10 rounded-full bg-blue-50 text-blue-900 grid place-items-center"><Building2 className="w-5 h-5"/></div><div><h3 className="text-lg font-bold text-blue-900">{o.name}</h3><p className="text-sm text-slate-600 mt-1">{o.address}</p></div></div>{o.phone&&<p className="mt-4 text-sm flex gap-2"><Phone className="w-4 h-4"/>{o.phone}</p>}{o.email&&<p className="mt-2 text-sm text-blue-700 flex gap-2"><Mail className="w-4 h-4"/>{o.email}</p>}</article>)}</div></section>}
  </main>
 </div>
}
const Info=({title,text}:{title:string,text:string})=><article className="bg-white border border-slate-200 p-6"><Users className="text-blue-900"/><h2 className="text-lg font-bold text-blue-900 mt-4">{title}</h2><p className="text-sm leading-6 text-slate-600 mt-2">{text}</p></article>;
