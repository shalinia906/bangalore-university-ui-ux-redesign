import React, {useMemo, useState} from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { getProgrammeDirectory } from '../data/programmeDirectory';
import { officialMenuSections } from '../data/officialMenu';
import constantImage from '../assets/about-quick/Constant.webp';

type Props={slug:string;onNavigate:(p:string)=>void};
const C=constantImage;
const normalise=(name:string,duration:string)=>{const n=name.toLowerCase();if(n.includes('ph.d')||n.includes('phd'))return '4 Years';if(n.includes('integrated'))return '5 Years';if(n.includes('diploma'))return '1 Year';if(/m\.?a\.?|m\.?sc|m\.?com|mba|mca|m\.ed|ll\.m|master/.test(n))return '2 Years';return duration==='Duration not specified'?'As per University regulations':duration};
const category=(name:string)=>{const n=name.toLowerCase();if(n.includes('ph.d')||n.includes('phd'))return 'Ph.D. Programmes';if(n.includes('integrated'))return 'Integrated Programmes';if(n.includes('diploma'))return 'Diploma / PG Diploma Programmes';if(n.includes('certificate'))return 'Certificate Programmes';if(/m\.?a\.?|m\.?sc|m\.?com|mba|mca|m\.ed|ll\.m|master/.test(n))return 'Postgraduate Programmes';if(/b\.?a|b\.?sc|b\.?com|bca|bba|ll\.b|bachelor/.test(n))return 'Undergraduate Programmes';return 'Other University Programmes'};
const descriptions:Record<string,string>={
 'choice-based-credit-system':'The Choice Based Credit System provides a flexible academic framework that enables students to earn credits through prescribed core, elective and skill-oriented courses in accordance with Bangalore University regulations.',
 'syllabus':'Bangalore University syllabi are maintained with the respective academic departments and programmes. Students can use the existing department-wise Syllabus sections to access the syllabus resources already available in this website.',
 'academic-calendar':'The Academic Calendar provides the University’s academic schedule, including teaching periods, examinations, holidays and other important academic activities. Verified calendars and notices can be added here as they are issued.',
 'swayam':'SWAYAM supports online learning through approved digital courses and enables students to supplement classroom learning in accordance with applicable University and regulatory guidelines.',
 'students-club':'The Students Club provides a platform for students to participate in academic, cultural, creative and co-curricular activities and encourages interaction, leadership and campus engagement.',
 'ombudsperson-sgrc':'The Ombudsperson and Student Grievance Redressal mechanism supports fair and transparent resolution of eligible student grievances in accordance with applicable University regulations.'
};
const labels:Record<string,string>={'choice-based-credit-system':'Choice Based Credit System','academic-calendar':'Academic Calendar','students-club':'Students Club','ombudsperson-sgrc':'Ombudsperson (SGRC)','swayam':'SWAYAM','syllabus':'Syllabus','scholarships-and-fellowships':'Scholarships and Fellowships','programmes':'Programmes'};
const Shell=({title,onNavigate,children}:{title:string;onNavigate:(p:string)=>void;children:React.ReactNode})=><div className="institutional-page bg-slate-50 min-h-screen"><Breadcrumb items={[{label:'Students',href:'/official/students'},{label:title}]} onNavigate={onNavigate}/><main className="fac-detail"><div className="student-title-row"><h1 className="fac-title">{title.toUpperCase()}</h1></div><img className="fac-constant" src={C} alt="Bangalore University"/>{children}</main></div>;
const Section=({title,children}:{title:string;children:React.ReactNode})=><section className="fac-section"><h2>{title}</h2>{children}</section>;
export const StudentsDetailPage:React.FC<Props>=({slug,onNavigate})=>{
 if(slug==='syllabus'){
  const [active,setActive]=useState('ug');
  const syllabusTabs=[
   {id:'ug',label:'Under Graduate Syllabus'},
   {id:'pgd',label:'PG Diploma Syllabus'},
   {id:'integrated',label:'Integrated & Honors Programme Syllabus'},
   {id:'pg',label:'Post Graduate Syllabus'}
  ];
  const ugPdfs=[
   {name:'UG Resource 1',file:'/documents/syllabus/ug/1.pdf'},
   {name:'UG Resource 2',file:'/documents/syllabus/ug/2.pdf'},
   {name:'UG Resource 3',file:'/documents/syllabus/ug/3.pdf'},
   {name:'UG Resource 4',file:'/documents/syllabus/ug/4.pdf'},
   {name:'UG Resource 5',file:'/documents/syllabus/ug/5.pdf'},
   {name:'UG Resource 6',file:'/documents/syllabus/ug/6.pdf'}
  ];
  const titles:Record<string,string>={ug:'Under Graduate Syllabus',pgd:'PG Diploma Syllabus',integrated:'Integrated & Honors Programme Syllabus',pg:'Post Graduate Syllabus'};
  return <Shell title="Syllabus" onNavigate={onNavigate}><div className="syllabus-layout"><aside className="syllabus-side" aria-label="Syllabus categories">{syllabusTabs.map(t=><button key={t.id} className={active===t.id?'active':''} onClick={()=>setActive(t.id)}>{t.label}<span>›</span></button>)}</aside><section className="syllabus-content"><h2>{titles[active]}</h2>{active==='ug'?<><p>Under Graduate syllabus and e-book resources hosted directly on the Bangalore University website.</p><div className="syllabus-resource-list">{ugPdfs.map((x,i)=><div key={x.file} className="syllabus-resource"><span>{x.name}</span><div className="pdf-actions"><a href={x.file} target="_blank" rel="noreferrer">View PDF</a><a href={x.file} download>Download PDF</a></div></div>)}</div></>:<p>The University PDF resources for this category will be displayed here as locally hosted View PDF / Download PDF documents. No old Bangalore University website redirect is used.</p>}</section></div></Shell>;
 }
 if(slug==='programmes'){
  const rows=getProgrammeDirectory();
  const groups=useMemo(()=>rows.reduce((a,r)=>{const k=category(r.sourceName);(a[k]??=[]).push(r);return a},{} as Record<string,typeof rows>),[rows]);
  const order=['Postgraduate Programmes','Undergraduate Programmes','Integrated Programmes','Diploma / PG Diploma Programmes','Certificate Programmes','Ph.D. Programmes','Other University Programmes'];
  const [open,setOpen]=useState('Postgraduate Programmes');
  return <Shell title="Programmes" onNavigate={onNavigate}><Section title="Programmes Offered"><p>Explore programmes offered across Bangalore University departments. The list reuses the programme information already maintained in this project and displays the applicable programme duration.</p><div className="student-accordions">{order.filter(k=>groups[k]?.length).map(k=><div className="student-accordion" key={k}><button onClick={()=>setOpen(open===k?'':k)}><span>{k}</span><b>{open===k?'−':'+'}</b></button>{open===k&&<div className="student-programme-list">{groups[k].map((r,i)=><div className="student-programme-row" key={`${r.id}-${i}`}><div><strong>{r.sourceName}</strong><span>{r.department}</span></div><em>{normalise(r.sourceName,r.duration)}</em></div>)}</div>}</div>)}</div></Section></Shell>;
 }
 if(slug==='scholarships-and-fellowships') return <Shell title="Scholarships and Fellowships" onNavigate={onNavigate}><Section title="Student Scholarships & Fellowships"><p>Bangalore University students may access scholarship and fellowship support through applicable University, State and Central Government schemes. Existing scholarship notices and resources in the project are reused here rather than duplicated.</p><div className="student-accordions"><div className="student-accordion"><button><span>Scholarship Notifications & Student Support</span><b>+</b></button></div><div className="student-accordion"><button><span>State Scholarship Portal (SSP)</span><b>+</b></button></div><div className="student-accordion"><button><span>Research Fellowships</span><b>+</b></button></div></div></Section></Shell>;
 const title=labels[slug]||officialMenuSections.flatMap(s=>s.children).find(n=>n.href===`/official/students/${slug}`)?.label||slug.replaceAll('-',' ');
 return <Shell title={title} onNavigate={onNavigate}><Section title={`About ${title}`}><p>{descriptions[slug]||`This student service supports Bangalore University learners in relation to ${title.toLowerCase()}. Detailed verified information can be added through the University content management controls when available.`}</p></Section></Shell>;
};
