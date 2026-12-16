import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

interface Props { path: string; onNavigate: (path:string)=>void }

const tabs = [
  ['About Us','/official/academics/community-colleges'],
  ['Applications','/official/academics/community-colleges/applications'],
  ['Approved Institutes','/official/academics/community-colleges/approved-institutes'],
  ['Courses & Syllabus','/official/academics/community-colleges/courses-syllabus'],
  ['MoU','/official/academics/community-colleges/mou'],
  ['Norms/Guidelines','/official/academics/community-colleges/norms-guidelines'],
  ['Announcements','/official/academics/community-colleges/announcements'],
  ['Contact Us','/official/academics/community-colleges/contact'],
] as const;

export const CommunityCollegesPage: React.FC<Props> = ({path,onNavigate}) => {
  const current = tabs.find(([,href])=>href===path) || tabs[0];
  return <div className="institutional-page min-h-screen bg-slate-50">
    <Breadcrumb items={[{label:'Academics',href:'/academics'},{label:'Community Colleges'}]} onNavigate={onNavigate}/>
    <main className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white border border-slate-200 p-5 sm:p-7">
        <h1 className="text-3xl font-bold text-blue-950">Community Colleges</h1>
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 items-start">
          <nav className="border-t border-slate-200" aria-label="Community Colleges sections">
            {tabs.map(([label,href])=><button key={href} onClick={()=>onNavigate(href)} className={`w-full text-left px-4 py-3 border-b border-slate-200 border-l-4 font-medium transition ${current[1]===href?'border-l-blue-700 bg-blue-50 text-blue-900':'border-l-blue-500 bg-slate-50 hover:bg-slate-100 text-slate-800'}`}>{label}</button>)}
          </nav>
          <section className="min-h-[260px]">
            {/* Public blank-page rule: verified Bangalore University content is added here only when supplied/available. */}
          </section>
        </div>
      </div>
    </main>
  </div>
}
