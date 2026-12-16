import React from 'react';
import { Landmark, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { syndicateMembers } from '../data/administration';
import { cmsKeys, useCmsRows, type CommitteeCmsRow } from '../data/simpleCms';

const MemberPhoto: React.FC<{ large?: boolean }> = ({ large = false }) => (
  <div className={`${large ? 'w-36 h-44 sm:w-44 sm:h-52' : 'w-28 h-32'} bg-slate-100 border border-slate-200 grid place-items-center shrink-0`}>
    <UserRound className={`${large ? 'w-16 h-16' : 'w-11 h-11'} text-slate-400`} />
  </div>
);

const ContactDetails: React.FC<{ address:string; phone?:string; email?:string }> = ({ address, phone, email }) => (
  <div className="mt-3 space-y-2 text-[15px] leading-6 text-slate-700">
    <div className="flex gap-2"><MapPin className="w-4 h-4 mt-1 shrink-0 text-blue-700"/><span>{address}</span></div>
    {phone && <div className="flex gap-2"><Phone className="w-4 h-4 mt-1 shrink-0 text-blue-700"/><span>{phone}</span></div>}
    {email && <div className="flex gap-2"><Mail className="w-4 h-4 mt-1 shrink-0 text-blue-700"/><a className="text-blue-700 font-semibold break-all hover:underline" href={`mailto:${email}`}>{email}</a></div>}
  </div>
);

export const syndicateCmsDefaults: CommitteeCmsRow[] = syndicateMembers.map((m,i)=>({id:`syn-${m.id}`,name:m.name,designation:i===0?'Chairman, Syndicate':'Syndicate Member',details:[m.address,m.phone?`Ph: ${m.phone}`:'',m.email||''].filter(Boolean).join(' · ')}));

export const SyndicatePage: React.FC<{ onNavigate:(path:string)=>void }> = ({ onNavigate }) => {
  const cmsRows=useCmsRows(cmsKeys.SYNDICATE,syndicateCmsDefaults);
  const [chairman, ...members] = cmsRows;
  if(!chairman) return <div className="institutional-page min-h-screen bg-white"><Breadcrumb items={[{label:'Authorities',href:'/official/authorities'},{label:'Syndicate'}]} onNavigate={onNavigate}/><main className="max-w-7xl mx-auto px-4 py-10"><h1 className="text-4xl font-bold text-blue-950">Syndicate</h1></main></div>;

  return (
    <div className="institutional-page min-h-screen bg-white">
      <Breadcrumb items={[{label:'Authorities',href:'/official/authorities'},{label:'Syndicate'}]} onNavigate={onNavigate}/>

      <header className="py-9 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-blue-700 text-xs font-extrabold uppercase tracking-[.18em]"><Landmark className="w-4 h-4"/> University Authority</div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-blue-800 uppercase">Syndicate</h1>
          <div className="w-20 h-1 bg-amber-400 mx-auto mt-4" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <section>
          <h2 className="text-2xl font-bold text-blue-800 uppercase tracking-wide">Chairman</h2>
          <div className="mt-6 border border-blue-100 bg-blue-50/70">
            <div className="px-5 py-4 bg-blue-100 text-slate-900">
              <div className="font-bold text-xl">The Vice-Chancellor</div>
              <div className="mt-1 text-sm">Chairman, Syndicate · Bangalore University</div>
            </div>
            <div className="p-5 sm:p-7 flex flex-col sm:flex-row gap-6 items-start">
              <MemberPhoto large />
              <div className="flex-1 pt-1">
                <h3 className="text-2xl font-bold text-blue-700">{chairman.name}</h3>
                <p className="mt-1 font-semibold text-slate-700">Chairman of the Syndicate</p>
                <p className="mt-3 leading-7 text-slate-700">{chairman.details}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold text-blue-800 uppercase tracking-wide">Members of the Syndicate</h2>
          </div>
          <div className="mt-7 grid grid-cols-1 xl:grid-cols-2 gap-x-10 gap-y-9">
            {members.map((member) => (
              <article key={member.id} className="flex flex-col sm:flex-row gap-5 border-b border-slate-200 pb-8">
                <MemberPhoto />
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold text-blue-700">{member.name}</h3>
                  <p className="mt-3 leading-7 text-slate-700">{member.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
