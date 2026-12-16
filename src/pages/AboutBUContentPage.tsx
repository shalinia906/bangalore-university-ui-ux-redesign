import React from 'react';
import { Award, Download, ExternalLink, FileText, Landmark, Network } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { cmsKeys, useCmsRows, type DocumentCmsRow } from '../data/simpleCms';
import budgetPdf from '../assets/about-bu/budget-estimates-2024-25.pdf?url';
import organogramPdf from '../assets/about-bu/organogram.pdf?url';
import awards2017 from '../assets/about-bu/awards-2017.pdf?url';
import awards2018 from '../assets/about-bu/awards-2018.pdf?url';
import awards2019 from '../assets/about-bu/awards-2019.pdf?url';
import awards2020 from '../assets/about-bu/awards-2020.pdf?url';
import awards2021 from '../assets/about-bu/awards-2021.pdf?url';
import awards2022 from '../assets/about-bu/awards-2022.pdf?url';

interface Props { kind: 'annual-reports'|'crest'|'act-statutes'|'organogram'|'achievements'; onNavigate:(path:string)=>void }

const policyTitles = [
  'Committees Constituted for Various purposes',
  'Code of Ethics for research through Research Advisory Committee',
  'Code of Ethics for research through Plagiarism check',
  'Incubation Centre', 'IT Policy', 'Research Policy', 'Consultancy Policy', 'Maintenance Policy',
  'Bangalore University Employees Service (conduct) Rules', 'THE KARNATAKA CIVIL SERVICES (KCSR) RULES',
  'Bangalore University Statutes',
  'Statutes related to Promotion of Academic Staff under the Career Advancement Scheme',
  'Statutes governing Establishment of Sri Alampalli Venkataram Chair in Labour Research',
  'Statutes related to Affiliation to Colleges, Autonomous Colleges, Research Centers',
  'Statutes regarding Recognition of certain Institutions for Specified Studies/ Specialised Studies & Research',
  'Statute governing nomination of students to the Academic Council'
];
const defaultPolicies:DocumentCmsRow[]=policyTitles.map((title,i)=>({id:`statute-${i+1}`,title,url:''}));
const defaultAwards:DocumentCmsRow[] = [['2022', awards2022], ['2021', awards2021], ['2020', awards2020], ['2019', awards2019], ['2018', awards2018], ['2017', awards2017]].map(([year,url])=>({id:`award-${year}`,year,title:`List of Awards – ${year}`,url}));
const defaultAnnual:DocumentCmsRow[]=[{id:'annual-2024',year:'2024–25',title:'Annual Budget Estimates 2024–25',url:budgetPdf}];
const defaultOrganogram:DocumentCmsRow[]=[{id:'organogram-current',title:'Bangalore University Organogram',url:organogramPdf}];

export const AboutBUContentPage: React.FC<Props> = ({kind,onNavigate}) => {
  const annualDocs=useCmsRows(cmsKeys.ANNUAL,defaultAnnual); const policies=useCmsRows(cmsKeys.STATUTES,defaultPolicies); const awardDocs=useCmsRows(cmsKeys.ACHIEVEMENTS,defaultAwards); const organograms=useCmsRows(cmsKeys.ORGANOGRAM,defaultOrganogram); const currentOrganogram=organograms[0];
  const title = kind==='annual-reports'?'Annual Reports':kind==='crest'?'The Crest':kind==='act-statutes'?'Act and Statutes':kind==='organogram'?'Organogram':'Achievements';
  return <div className="institutional-page min-h-screen bg-slate-50">
    <Breadcrumb items={[{label:'About BU'},{label:title}]} onNavigate={onNavigate}/>
    <div className="official-page-hero"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="official-page-kicker"><Landmark className="w-4 h-4"/> Bangalore University</div><h1>{title}</h1></div></div>
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {kind==='annual-reports' && <section className="about-source-card"><h2>Annual Reports / Budget Documents</h2>{annualDocs.map(d=><a key={d.id} className="about-doc-row" href={d.url} target="_blank" rel="noreferrer"><span><FileText/>{d.title}</span><b>View / Download PDF <Download/></b></a>)}</section>}
      {kind==='crest' && <section className="about-source-card crest-layout"><div className="crest-emblem" aria-label="Bangalore University crest">BU</div><div><h2>DESCRIPTION OF THE CREST</h2><p>The crest of the University contains the motto in Sanskrit <span className="crest-motto">Jnanam Vijnanasahitham (Yagnatva Mokshasesshumbhat - Bhagavad Gita IX.I)</span> which when freely translated would mean that Knowledge together with the knowledge of the supreme releases one from all evils.</p><p>At the heart of the crest is the lamp of knowledge. The surrounding atomic configuration signifies science. The ears of corn stand for prosperity. The tower on the top is the Kempe Gowda Tower which signifies that the city of Bangalore was founded by Kempe Gowda in 1537.</p></div></section>}
      {kind==='act-statutes' && <section className="about-source-card"><h2>University Statutes &amp; Policies</h2><div className="policy-list">{policies.map((p)=><div className="policy-row" key={p.id}><FileText/><span>{p.url?<a href={p.url} target="_blank" rel="noreferrer">{p.title}</a>:p.title}</span></div>)}</div><a className="official-source-link" href="https://bangaloreuniversity.karnataka.gov.in/338/university-statutes/en" target="_blank" rel="noreferrer">Open official University Statutes &amp; Policies source <ExternalLink/></a></section>}
      {kind==='organogram' && <section className="about-source-card"><h2><Network className="inline-icon"/> Bangalore University Organogram</h2>{currentOrganogram&&<><div className="pdf-frame"><iframe title="Bangalore University Organogram" src={currentOrganogram.url}/></div><a className="official-source-link" href={currentOrganogram.url} target="_blank" rel="noreferrer">Open Organogram PDF <ExternalLink/></a></>}</section>}
      {kind==='achievements' && <section className="about-source-card"><h2><Award className="inline-icon"/> Achievements — List of Awards</h2><div className="achievement-grid">{awardDocs.map((d)=><a key={d.id} href={d.url} target="_blank" rel="noreferrer" className="achievement-card"><Award/><div><strong>{d.title}</strong><span>View official Bangalore University awards PDF</span></div><ExternalLink/></a>)}</div></section>}
    </main>
  </div>
}
