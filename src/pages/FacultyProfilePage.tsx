import React, { useEffect, useState } from 'react';
import { UserRound, Mail, Phone, Download, ExternalLink } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { universityDepartments } from '../data/academics';
import { departmentProfiles } from '../data/departmentProfiles';
import { facultyScholarKey, type FacultyScholarOverrides, type FacultyScholarOverride, type ScholarMetrics } from '../data/facultyScholar';

const sections=['Profile','Education & Career','Research Areas','Publications','Teaching','Projects','Research Guidance','Institutional Responsibilities','Awards & Memberships','Visits / Collaborations / Program Organized'] as const;

const lawFaculty=[
 {name:'Dr. Satish Gowda N',qualification:'B.A.LL.M., M.A., M.Phil., PGDHRM, PGDMCJ., Ph.D',designation:'Dean',specialization:'',profile:null},
 {name:'Dr. Suresh V. Nadagoudar',qualification:'M.A., LL.M, Ph.D',designation:'Professor, on deputation to RDPR University, Gadag',specialization:'Labour Laws',profile:'/src/assets/constituent-units/law-faculty/dr-suresh-v-nadagoudar.pdf'},
 {name:'Dr. V Sudesh',qualification:'B.A., LL.B, LL.M, Ph.D',designation:'Professor',specialization:'Labour Laws',profile:'/src/assets/constituent-units/law-faculty/dr-v-sudesh.pdf'},
 {name:'Dr. N. Dasharath',qualification:'LL.M., Ph.D',designation:'Principal',specialization:'Labour Laws',profile:'/src/assets/constituent-units/law-faculty/dr-n-dasharath.pdf'},
 {name:'Dr. Jyothi Vishwanath',qualification:'B.A., LL.B, LL.M, M.Phil, Ph.D',designation:'In-charge chairman, Professor',specialization:'Mercantile Laws',profile:'/src/assets/constituent-units/law-faculty/dr-jyothi-vishwanath.pdf'},
 {name:'Dr. Chandrakanthi. L',qualification:'B.Com., LL.M., Ph.D',designation:'Associate Professor',specialization:'Constitutional & Business Law',profile:'/src/assets/constituent-units/law-faculty/dr-chandrakanthi-l.pdf'}
];
const peFaculty=[
 {name:'Dr. P. C. Krishnaswamy',qualification:'M.Sc, M.P.Ed., Ph.D',designation:'Professor',specialization:'Educational Psychology; Research methods in Physical Education; Athletic and Yoga',profile:null},
 {name:'Dr. K. K. Amarnath',qualification:'B.Com., M.P.Ed M.Phil., NIS, Dip. in Swimming',designation:'Professor',specialization:'Evaluation in Physical Education; Guidance and counseling; Principles of officiating and coaching, Swimming and Hockey',profile:null},
 {name:'Dr. Ramesh H Kittur',qualification:'Ph.D.',designation:'Assistant Professor',specialization:'',profile:null}
];

export const FacultyProfilePage:React.FC<{kind:'department'|'constituent'; groupId:string; facultyIndex:number; onNavigate:(p:string)=>void; scholarOverrides?:FacultyScholarOverrides; onScholarChange?:(key:string,value:FacultyScholarOverride)=>void}> = ({kind,groupId,facultyIndex,onNavigate,scholarOverrides={},onScholarChange})=>{
 const [active,setActive]=useState<(typeof sections)[number]>('Profile');
 let faculty:any={}; let parent=''; let back='/departments';
 if(kind==='department'){
   const dept=universityDepartments.find(d=>d.id===groupId);
   const rows:any[][]=departmentProfiles[groupId]?.faculty||[];
   const row=rows[facultyIndex]||[];
   faculty={name:row[0]||dept?.headOfDepartment||'Faculty Member',qualification:row[1],designation:row[2],specialization:row[3],profile:row[4],email:undefined,phone:undefined,photo:row[5]};
   parent=dept?.name||'Department'; back=`/departments/${groupId}`;
 }else{
   const list=groupId==='law'?lawFaculty:peFaculty;
   faculty=list[facultyIndex]||{};
   parent=groupId==='law'?'University Law College':'University College of Physical Education';
   back=groupId==='law'?'/official/about-bu/constituent-units/university-law-college':'/official/about-bu/constituent-units/physical-education';
 }
 const research=(faculty.specialization||'').split(';').map((x:string)=>x.trim()).filter(Boolean);
 const academicIdentity:Record<string,string> =
   kind==='department' && groupId==='dept-cs' && facultyIndex===0
     ? {
         googleScholar:'https://scholar.google.com/citations?user=Y_KynNYAAAAJ&hl=en',
         scopusId:'57201885337',
         vidwanId:'208189',
         irinsUrl:'https://bangaloreuniversity.irins.org/profile/208189',
         citations:'25',
         hIndex:'3'
       }
   : kind==='department' && groupId==='dept-cs' && facultyIndex===1
     ? {
         googleScholar:'https://scholar.google.co.in/citations?user=ZvpKAZEAAAAJ&hl=en',
         scopusId:'36606066600',
         vidwanId:'208190',
         irinsUrl:'https://bangaloreuniversity.irins.org/profile/208190',
         citations:'431',
         hIndex:'10'
       }
   : kind==='department' && groupId==='dept-cs' && facultyIndex===2
     ? {
         googleScholar:'https://scholar.google.com/citations?user=wsd-Q7oAAAAJ',
         citations:'230',
         hIndex:'6',
         i10Index:'4'
       }
     : {};
 const scholarKey = facultyScholarKey(groupId, facultyIndex);
 const scholarOverride = scholarOverrides[scholarKey] || {};
 const scholarUrl = scholarOverride.url || academicIdentity.googleScholar || '';
 const [liveMetrics,setLiveMetrics] = useState<ScholarMetrics>({...academicIdentity,...(scholarOverride.metrics||{})});
 const [scholarStatus,setScholarStatus] = useState('');
 const [refreshingScholar,setRefreshingScholar] = useState(false);
 useEffect(()=>{ setLiveMetrics({...academicIdentity,...(scholarOverride.metrics||{})}); },[groupId,facultyIndex,scholarUrl]);
 const refreshScholar = async () => {
   if(!scholarUrl) return;
   setRefreshingScholar(true); setScholarStatus('');
   try { const response=await fetch(`/api/google-scholar?url=${encodeURIComponent(scholarUrl)}`); const data=await response.json(); if(!response.ok) throw new Error(data.error||'Google Scholar metrics could not be refreshed.'); const next={...liveMetrics,...data.metrics}; setLiveMetrics(next); onScholarChange?.(scholarKey,{url:scholarUrl,metrics:next}); setScholarStatus('Google Scholar metrics refreshed.'); }
   catch(error){setScholarStatus(error instanceof Error?error.message:'Refresh unavailable. Displaying saved values.');}
   finally{setRefreshingScholar(false);}
 };
 return <div className="min-h-screen bg-white">
   <Breadcrumb items={[{label:parent,href:back},{label:faculty.name||'Faculty Profile'}]} onNavigate={onNavigate}/>
   <main className="w-full px-5 sm:px-8 py-8 grid lg:grid-cols-[300px_minmax(0,1fr)] gap-8">
    <aside className="space-y-1 lg:sticky lg:top-5 lg:self-start">
      {sections.map(x=><button key={x} onClick={()=>setActive(x)} className={`w-full border-l-4 px-5 py-3 text-left font-medium ${active===x?'border-blue-600 bg-slate-600 text-white':'border-blue-600 bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>{x}</button>)}
    </aside>
    <section className="min-w-0">
      <h1 className="mb-5 text-center text-2xl font-bold uppercase text-blue-700">{active}</h1>
      {active==='Profile'?<div>
        <div className="grid md:grid-cols-[180px_minmax(0,1fr)] gap-6 items-start">
          <div className="flex h-[220px] w-[180px] items-center justify-center overflow-hidden border bg-slate-100">
            {faculty.photo?<img src={faculty.photo} alt={faculty.name} className="h-full w-full object-cover"/>:<UserRound className="h-24 w-24 text-slate-400"/>}
          </div>
          <div>
            <h2 className="border-b-2 border-blue-600 pb-2 text-xl font-bold uppercase">{faculty.name}</h2>
            {faculty.designation&&<p className="mt-2 font-semibold">{faculty.designation}</p>}
            {faculty.qualification&&<p className="mt-3"><strong>Qualification:</strong> {faculty.qualification}</p>}
            {research.length>0&&<div className="mt-4"><strong>Research Area</strong><ul className="list-disc pl-6">{research.map((r:string)=><li key={r}>{r}</li>)}</ul></div>}
            {faculty.email&&<p className="mt-3 flex gap-2"><Mail className="h-5 w-5"/>{faculty.email}</p>}
            {faculty.phone&&<p className="flex gap-2"><Phone className="h-5 w-5"/>{faculty.phone}</p>}
            <div className="mt-5 flex flex-wrap gap-3">
              {faculty.profile?<a href={faculty.profile} download className="inline-flex items-center gap-2 bg-[#1298df] px-5 py-2.5 font-bold text-white"><Download className="h-4 w-4"/>Download Full Profile</a>:<button type="button" className="inline-flex items-center gap-2 bg-[#1298df] px-5 py-2.5 font-bold text-white">Download Full Profile</button>}
              <button type="button" className="inline-flex items-center gap-2 bg-[#1298df] px-5 py-2.5 font-bold text-white">Download Short Profile</button>
            </div>
            <div className="mt-6 border-t pt-4">
              <h3 className="mb-3 font-bold uppercase text-slate-700">Academic Identity</h3>
              <div className="flex flex-wrap gap-3">
                {academicIdentity.scopusId ? <span className="rounded bg-orange-500 px-4 py-2 font-bold text-white">Scopus</span> : <button type="button" className="rounded bg-orange-500 px-4 py-2 font-bold text-white">Scopus</button>}
                <button type="button" className="rounded bg-orange-500 px-4 py-2 font-bold text-white">ORCID</button>
                {scholarUrl ? <a href={scholarUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded bg-orange-500 px-4 py-2 font-bold text-white">Google Scholar</a> : <span className="rounded bg-slate-300 px-4 py-2 font-bold text-slate-700">Google Scholar profile not added</span>}
                {academicIdentity.irinsUrl ? <a href={academicIdentity.irinsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded bg-orange-500 px-4 py-2 font-bold text-white">Vidwan / IRINS</a> : <button type="button" className="rounded bg-orange-500 px-4 py-2 font-bold text-white">Vidwan / IRINS</button>}
              </div>
              <h3 className="mb-3 mt-5 font-bold uppercase text-slate-700">Research Credentials</h3>
              <div className="flex flex-wrap gap-3">
                <span className="rounded bg-green-700 px-4 py-2 font-bold text-white">H-Index - {liveMetrics.hIndex||'—'}</span>
                <span className="rounded bg-green-700 px-4 py-2 font-bold text-white">Citations - {liveMetrics.citations||'—'}</span>
                <span className="rounded bg-green-700 px-4 py-2 font-bold text-white">i10-Index - {liveMetrics.i10Index||'—'}</span>
                <span className="rounded bg-slate-100 px-4 py-2 font-semibold text-slate-800">H-Index since 2021 - {liveMetrics.hIndexSince2021||'—'}</span>
                <span className="rounded bg-slate-100 px-4 py-2 font-semibold text-slate-800">Citations since 2021 - {liveMetrics.citationsSince2021||'—'}</span>
                <span className="rounded bg-slate-100 px-4 py-2 font-semibold text-slate-800">i10-Index since 2021 - {liveMetrics.i10IndexSince2021||'—'}</span>
              </div>
              {scholarUrl&&<div className="mt-3 flex flex-wrap items-center gap-3"><button onClick={refreshScholar} disabled={refreshingScholar} className="rounded-lg border border-blue-700 px-3 py-2 text-sm font-semibold text-blue-800 disabled:opacity-60">{refreshingScholar?'Refreshing…':'Refresh Google Scholar metrics'}</button>{scholarStatus&&<span role="status" className="text-sm text-slate-600">{scholarStatus}</span>}</div>}
            </div>
          </div>
        </div>
        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <section><h3 className="border-b pb-2 text-lg font-bold text-blue-700">Research Area</h3>{research.length?<ul className="mt-3 list-disc pl-6">{research.map((r:string)=><li key={r}>{r}</li>)}</ul>:<div className="min-h-12"/>}</section>
          <section><h3 className="border-b pb-2 text-lg font-bold text-blue-700">Courses Teaching</h3><div className="min-h-12"/></section>
        </div>
      </div>:<div className="min-h-[320px] border-t border-slate-200 pt-6">
        {active==='Education & Career'&&faculty.qualification?<p><strong>Qualification:</strong> {faculty.qualification}</p>:null}
        {active==='Research Areas'&&research.length?<ul className="list-disc pl-6">{research.map((r:string)=><li key={r}>{r}</li>)}</ul>:null}
      </div>}
    </section>
   </main>
 </div>;
};
