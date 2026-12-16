import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { universityDepartments } from '../data/academics';
import { getCustomDepartments, getDepartmentOverrides } from '../data/customDepartments';
import { getDepartmentProgrammes } from '../data/programmeDirectory';
import { departmentProfiles } from '../data/departmentProfiles';
import { departmentLocations, mainGateLocation } from '../data/departmentLocations';
import { Mail, MapPin, Phone, Users, GraduationCap, Trophy, FlaskConical, ChevronDown, FileText, CalendarDays, Landmark, UserRound } from 'lucide-react';

interface Props { departmentId: string; onNavigate: (path: string) => void; }
const tabs=['About the Department','Members of the Faculty','Programmes Offered','Achievements','Major Facilities','Board of Studies','Syllabus','Fee Structure','Events','Contact'] as const;
type Tab=(typeof tabs)[number];

const normaliseDuration=(name:string,current?:string)=>{
 const n=name.toLowerCase();
 if(n.includes('integrated')) return '5 Years';
 if(n.includes('ph.d')||n.includes('phd')) return '4 Years';
 if(n.includes('diploma')) return '1 Year';
 if(/m\.?\s*(sc|a|com|ba|ed|lib)|master|llm|m\.tech/i.test(name)) return '2 Years';
 return current||'—';
};

export const DepartmentDetailPage: React.FC<Props> = ({departmentId,onNavigate}) => {
 const baseBuiltIn=universityDepartments.find(d=>d.id===departmentId); const builtIn=baseBuiltIn?{...baseBuiltIn,...(getDepartmentOverrides()[departmentId]||{})}:undefined; const custom=getCustomDepartments().find(d=>d.id===departmentId); const dept:any=builtIn||(custom?{...custom,establishedYear:custom.establishedYear||'—',description:custom.description||'',programsOffered:[custom.degree],highlights:[...(custom.achievements?[custom.achievements]:[]),...(custom.facilities?[custom.facilities]:[])],contactEmail:custom.contactEmail||'—',contactPhone:custom.contactPhone||'—',location:custom.location||'—',headOfDepartment:custom.headOfDepartment||'—'}:undefined);
 const syncedProgrammes=getDepartmentProgrammes(departmentId); const profile=departmentProfiles[departmentId]; const mapLocation=departmentLocations[departmentId]; const [active,setActive]=useState<Tab>('About the Department');
 if(!dept)return <div className="p-10"><h1 className="text-2xl font-bold">Department not found</h1><button onClick={()=>onNavigate('/departments')} className="mt-4 font-semibold text-blue-700">Back to University Departments</button></div>;
 const has=(v:any)=>v&&v!=='—';
 return <div className="min-h-screen bg-white">
  <Breadcrumb items={[{label:'Academics',href:'/academics'},{label:'Departments',href:'/departments'},{label:dept.name}]} onNavigate={onNavigate}/>
  <section className="border-b bg-white"><div className="w-full px-5 sm:px-8 py-7 text-center"><h1 className="inline-block bg-sky-100 px-5 py-2 text-3xl sm:text-4xl font-display font-bold uppercase text-blue-700">{dept.name}</h1></div></section>
  <div className="w-full px-5 sm:px-8 pt-6">
    <div className="mx-auto grid w-full gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(390px,.85fr)]">
      <DepartmentImagePanel departmentName={dept.name} profile={profile} />
      <DepartmentLocationPanel departmentName={dept.name} location={mapLocation} />
    </div>
  </div>
  <main className="w-full px-5 sm:px-8 py-8 grid lg:grid-cols-[300px_minmax(0,1fr)] gap-8">
   <aside className="space-y-1 lg:sticky lg:top-5 lg:self-start">{tabs.map(t=><button key={t} onClick={()=>setActive(t)} className={`w-full border-l-4 px-5 py-3.5 text-left text-[19px] font-medium transition ${active===t?'border-blue-600 bg-slate-600 text-white':'border-blue-600 bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>{t}</button>)}</aside>
   <section className="min-w-0"><div className="overflow-hidden border border-sky-300 bg-white"><div className="bg-[#087fc1] px-6 py-4 text-white"><h2 className="text-2xl font-bold">{active}</h2></div><div className="p-6 sm:p-8 text-[19px] leading-[1.75] text-slate-700">
    {active==='About the Department'&&<DepartmentAbout dept={dept} profile={profile} mapLocation={mapLocation} />}
    {active==='Members of the Faculty'&&<DepartmentFaculty dept={dept} profile={profile} departmentId={departmentId} onNavigate={onNavigate} />}
    {active==='Programmes Offered'&&<div className="space-y-3">{syncedProgrammes.map(p=><Accordion key={p.id} title={p.sourceName}><div className="grid sm:grid-cols-2 gap-3"><Info icon={<GraduationCap/>} label="Programme" value={p.sourceName}/><Info icon={<CalendarDays/>} label="Duration" value={normaliseDuration(p.sourceName,p.duration)}/></div></Accordion>)}</div>}
    {active==='Achievements'&&<div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6"><ul className="space-y-4">{dept.highlights?.map((h:string,i:number)=><li key={i} className="flex items-start gap-3"><Trophy className="mt-1 h-5 w-5 shrink-0 text-amber-600"/><span>{h}</span></li>)}</ul></div>}
    {active==='Major Facilities'&&<div className="space-y-3">{dept.highlights?.map((h:string,i:number)=><Accordion key={i} title={`Facility ${i+1}`}><div className="flex gap-3"><FlaskConical className="w-5 h-5 text-sky-700 shrink-0 mt-1"/><span>{h}</span></div></Accordion>)}</div>}
    {active==='Board of Studies'&&<div className="space-y-3">{['Faculty Members','Subject Experts','Industrial Experts','Alumni'].map(x=><Accordion key={x} title={x}>{x==='Faculty Members'&&has(dept.headOfDepartment)?<FacultyCard name={dept.headOfDepartment} designation="Head of Department" email={dept.contactEmail} phone={dept.contactPhone}/>:<div className="min-h-6" />}</Accordion>)}</div>}
    {active==='Syllabus'&&<div className="space-y-3">{syncedProgrammes.map(p=><Accordion key={p.id} title={p.sourceName}>{p.syllabusUrl&&<DocumentActions url={p.syllabusUrl} label="Syllabus"/>}</Accordion>)}</div>}
    {active==='Fee Structure'&&<div className="space-y-3">{syncedProgrammes.map(p=><Accordion key={p.id} title={p.sourceName}/>)}</div>}
    {active==='Events'&&<div className="space-y-3">{profile?.seminars&&<p>{profile.seminars}</p>}</div>}
    {active==='Contact'&&<div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{has(dept.headOfDepartment)&&<Info icon={<Users/>} label="Head / Chairperson" value={dept.headOfDepartment}/>} {has(mapLocation?.address||dept.location)&&<Info icon={<MapPin/>} label="Department Address" value={mapLocation?.address||dept.location}/>} {has(dept.contactEmail)&&<Info icon={<Mail/>} label="Email" value={dept.contactEmail}/>} {has(dept.contactPhone)&&<Info icon={<Phone/>} label="Phone" value={dept.contactPhone}/>}</div>}
   </div></div></section>
  </main>
 </div>;
};

const DepartmentImagePanel=({departmentName,profile}:{departmentName:string,profile:any})=>{
 return <div className="flex min-h-[420px] items-center justify-center border border-slate-200 bg-white p-2">
   {profile?.image
     ? <img src={profile.image} alt={profile.imageAlt||departmentName} className="h-auto max-h-[540px] w-full object-contain" />
     : <div className="flex min-h-[400px] w-full flex-col items-center justify-center bg-slate-50 px-8 text-center">
         <Landmark className="h-16 w-16 text-slate-300"/>
         <p className="mt-5 text-xl font-bold text-slate-500">Department Image</p>
         <p className="mt-2 text-base text-slate-400">Image will be updated when available.</p>
       </div>}
 </div>;
};

const DepartmentLocationPanel=({departmentName,location}:{departmentName:string,location?:any})=>{
 if(!location){
   return <aside className="overflow-hidden border border-slate-200 bg-white shadow-sm">
     <div className="bg-blue-950 px-5 py-4 text-white">
       <p className="text-xs font-bold uppercase tracking-[.18em] text-amber-300">Department Location</p>
       <h2 className="mt-1 text-xl font-bold">{departmentName}</h2>
     </div>
     <div className="space-y-4 p-5">
       <div className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-red-600"/><div><p className="text-sm font-bold uppercase tracking-wide text-slate-500">Address</p><p className="mt-1 text-[17px] font-semibold leading-7 text-slate-400">Department address will be updated when available.</p></div></div>
       <div className="flex h-[300px] items-center justify-center border border-slate-200 bg-slate-50 px-8 text-center">
         <div><MapPin className="mx-auto h-14 w-14 text-slate-300"/><p className="mt-4 text-lg font-bold text-slate-500">Bird View Route</p><p className="mt-2 text-base text-slate-400">Map and route from Bangalore University Main Gate will appear here.</p></div>
       </div>
       <div><p className="text-sm font-bold uppercase tracking-wide text-slate-500">Bird View Route</p><p className="mt-1 text-[16px] leading-6 text-slate-400">Bangalore University Main Gate → {departmentName}</p></div>
       <div className="flex flex-wrap gap-3">
         <span className="inline-flex cursor-not-allowed items-center gap-2 bg-slate-300 px-4 py-2.5 font-bold text-slate-500"><MapPin className="h-4 w-4"/>Department Map</span>
         <span className="inline-flex cursor-not-allowed items-center gap-2 border border-slate-300 px-4 py-2.5 font-bold text-slate-400"><Landmark className="h-4 w-4"/>Route from Main Gate</span>
       </div>
     </div>
   </aside>;
 }
 const destination=location.lat!=null&&location.lng!=null?`${location.lat},${location.lng}`:location.address;
 const directionsUrl=`https://www.google.com/maps/dir/?api=1&origin=${mainGateLocation.lat},${mainGateLocation.lng}&destination=${encodeURIComponent(destination)}&travelmode=walking`;
 const satelliteRoute=`https://maps.google.com/maps?saddr=${mainGateLocation.lat},${mainGateLocation.lng}&daddr=${encodeURIComponent(destination)}&t=k&z=16&output=embed`;
 return <aside className="overflow-hidden border border-slate-200 bg-white shadow-sm">
   <div className="bg-blue-950 px-5 py-4 text-white">
     <p className="text-xs font-bold uppercase tracking-[.18em] text-amber-300">Department Location</p>
     <h2 className="mt-1 text-xl font-bold">{departmentName}</h2>
   </div>
   <div className="space-y-4 p-5">
     <div className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-red-600"/><div><p className="text-sm font-bold uppercase tracking-wide text-slate-500">Address</p><p className="mt-1 text-[17px] font-semibold leading-7 text-slate-800">{location.address}</p></div></div>
     <div className="overflow-hidden border border-slate-200 bg-slate-100">
       <iframe title={`Bird view route from Bangalore University Main Gate to ${departmentName}`} src={satelliteRoute} className="h-[300px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
     </div>
     <div><p className="text-sm font-bold uppercase tracking-wide text-slate-500">Bird View Route</p><p className="mt-1 text-[16px] leading-6 text-slate-700">Bangalore University Main Gate → {departmentName}</p></div>
     <div className="flex flex-wrap gap-3">
       <a href={location.mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-blue-950 px-4 py-2.5 font-bold text-white"><MapPin className="h-4 w-4"/>Department Map</a>
       <a href={directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-blue-900 px-4 py-2.5 font-bold text-blue-900"><Landmark className="h-4 w-4"/>Route from Main Gate</a>
     </div>
   </div>
 </aside>;
};

const Accordion=({title,children,open=false}:{title:string,children?:React.ReactNode,open?:boolean})=>{const [expanded,setExpanded]=useState(open);return <div className="border border-sky-300 bg-white"><button type="button" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)} className="flex w-full items-center justify-between gap-4 bg-[#1298df] px-5 py-3 text-left text-[19px] font-bold text-white"><span>{title}</span><ChevronDown className={`h-5 w-5 transition ${expanded?'rotate-180':''}`}/></button>{expanded&&<div className="p-5">{children}</div>}</div>};
const Info=({icon,label,value}:{icon:React.ReactNode,label:string,value:string})=><div className="flex gap-3 rounded-lg border bg-slate-50 p-4"><span className="text-blue-700 [&>svg]:h-5 [&>svg]:w-5">{icon}</span><div><p className="text-sm font-bold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-[19px] font-semibold text-slate-800">{value}</p></div></div>;
const FacultyCard=({name,designation,email,phone}:{name:string,designation:string,email?:string,phone?:string})=><article className="border border-slate-200 bg-white p-5 shadow-sm"><div className="flex gap-4"><div className="flex h-24 w-24 shrink-0 items-center justify-center bg-slate-100 text-blue-800"><Users className="h-10 w-10"/></div><div><h3 className="text-xl font-bold text-blue-950">{name}</h3><p className="font-semibold text-slate-600">{designation}</p>{email&&email!=='—'&&<p className="mt-2 flex items-center gap-2"><Mail className="h-4 w-4"/>{email}</p>}{phone&&phone!=='—'&&<p className="flex items-center gap-2"><Phone className="h-4 w-4"/>{phone}</p>}</div></div></article>;
const DocumentActions=({url,label}:{url:string,label:string})=><div className="flex flex-wrap gap-3"><a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-blue-900 px-4 py-2 font-bold text-blue-900"><FileText className="h-4 w-4"/>View {label}</a><a href={url} download className="inline-flex items-center gap-2 bg-blue-950 px-4 py-2 font-bold text-white"><Landmark className="h-4 w-4"/>Download PDF</a></div>;

const DepartmentAbout=({dept,profile,mapLocation}:{dept:any,profile:any,mapLocation?:any})=>{
 const sourceSections:any[]=profile?.aboutSections||[];
 const findSection=(...names:string[])=>sourceSections.find((s:any)=>names.some(n=>s.title?.toLowerCase()===n.toLowerCase()));
 const used=new Set<any>();
 const take=(...names:string[])=>{const x=findSection(...names);if(x)used.add(x);return x;};
 const thrust=take('Thrust Areas','Thrust Area','Research Areas');
 const milestones=take('Milestones');
 const rollOfHonour=take('Roll of Honour','Roll of Honor');
 const body=(section:any)=>section?<>{section.text&&<p className="text-justify">{section.text}</p>}{section.items?.length&&<ul className="list-disc space-y-2 pl-6">{section.items.map((x:string)=><li key={x}>{x}</li>)}</ul>}</>:<div className="min-h-5"/>;
 return <div className="space-y-3">
   <Accordion title="Genesis" open>{dept.description?<p className="text-justify">{dept.description}</p>:<div className="min-h-5"/>}</Accordion>
   <Accordion title="Salient Features">{dept.highlights?.length?<ul className="list-disc space-y-2 pl-6">{dept.highlights.map((h:string)=><li key={h}>{h}</li>)}</ul>:<div className="min-h-5"/>}</Accordion>
   <Accordion title="Thrust Areas">{body(thrust)}</Accordion>
   <Accordion title="Milestones">{body(milestones)}</Accordion>
   <Accordion title="Roll of Honour">{body(rollOfHonour)}</Accordion>
   {(hasValue(dept.headOfDepartment)||profile?.chairTenure||hasValue(dept.location))&&<section className="mt-8 overflow-hidden rounded-xl border-2 border-blue-200 bg-slate-50 shadow-sm">
     <div className="border-b border-blue-200 bg-blue-950 px-5 py-3"><h3 className="text-xl font-bold text-white">Department Information</h3></div>
     <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
       {hasValue(dept.headOfDepartment)&&<Info icon={<Users/>} label="Head / Chairperson" value={dept.headOfDepartment}/>}
       {profile?.chairTenure&&<Info icon={<CalendarDays/>} label="Tenure" value={profile.chairTenure}/>}
       {hasValue(mapLocation?.address||dept.location)&&<Info icon={<MapPin/>} label="Location" value={mapLocation?.address||dept.location}/>} 
     </div>
   </section>}
 </div>;
};

const hasValue=(v:any)=>v&&v!=='—';
const DepartmentFaculty=({dept,profile,departmentId,onNavigate}:{dept:any,profile:any,departmentId:string,onNavigate:(p:string)=>void})=>{
 const rows:any[][]=profile?.faculty||[];
 if(!rows.length) return <div className="grid md:grid-cols-2 gap-x-10 gap-y-7">{hasValue(dept.headOfDepartment)&&<FacultyProfileCard row={[dept.headOfDepartment,'','Head / Chairperson','',undefined]} email={dept.contactEmail} phone={dept.contactPhone} onMore={()=>onNavigate(`/faculty-profile/department/${departmentId}/0`)}/>}</div>;
 return <div className="grid md:grid-cols-2 gap-x-10 gap-y-7">{rows.map((row:any[],i:number)=><FacultyProfileCard key={`${row[0]}-${i}`} row={row} onMore={()=>onNavigate(`/faculty-profile/department/${departmentId}/${i}`)}/>)}</div>;
};

const FacultyProfileCard=({row,email,phone,onMore}:{row:any[],email?:string,phone?:string,onMore?:()=>void})=>{
 const [name,qualification,designation,specialization,profileUrl,photoUrl]=row;
 return <article className="grid grid-cols-[145px_minmax(0,1fr)] gap-5 border-b border-slate-200 pb-6">
   <div className="flex h-[165px] w-[145px] items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 text-slate-400">{photoUrl?<img src={photoUrl} alt={name} className="h-full w-full object-cover object-top"/>:<UserRound className="h-20 w-20" aria-label="Faculty photo not provided"/>}</div>
   <div className="min-w-0 text-[16px] leading-[1.45] text-slate-800">
     <h3 className="border-b-2 border-blue-600 pb-1 text-[18px] font-bold uppercase text-slate-950">{name}</h3>
     {designation&&<p className="mt-1 font-medium">{designation}</p>}
     {qualification&&<p className="mt-2"><span className="font-semibold">Qualification:</span> {qualification}</p>}
     {specialization&&<div className="mt-2"><p className="font-semibold">Research Area</p><ul className="list-disc pl-5"><li>{specialization}</li></ul></div>}
     {email&&email!=='—'&&<p className="mt-2 flex items-start gap-2 break-all"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-500"/>{email}</p>}
     {phone&&phone!=='—'&&<p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-orange-500"/>{phone}</p>}
     {(profileUrl||onMore)&&<p className="mt-3 text-right"><button type="button" onClick={onMore} className="font-semibold text-blue-700 underline underline-offset-2">More...</button></p>}
   </div>
 </article>;
};
