import React, { useEffect, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  Users, 
  CheckCircle2, 
  Landmark,
  Eye
} from 'lucide-react';
import { statutoryOfficers, deansOfFaculties, syndicateMembers } from '../data/administration';

interface AdministrationPageProps {
  onNavigate: (path: string) => void;
}

export const AdministrationPage: React.FC<AdministrationPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'officers' | 'deans' | 'syndicate' | 'council'>('officers');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'syndicate') setActiveTab('syndicate');
    else if (hash === 'council') setActiveTab('council');
    else if (hash === 'authorities') setActiveTab('officers');
  }, []);

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Administration', href: '/administration' }, { label: activeTab.toUpperCase() }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <Landmark className="w-3.5 h-3.5" />
            <span>Governance & Statutory Authorities</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            University Administration & Leadership
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Statutory officers, university deans, the Syndicate, and Academic Council governing Bangalore University.
          </p>
        </div>
      </div>

      <div className="section-mobile-nav">
        <label htmlFor="section-nav-select">Administration</label>
        <select id="section-nav-select" value={activeTab} onChange={(e) => setActiveTab(e.target.value as any)}>
          <option key="officers" value="officers">Statutory Officers</option>
          <option key="deans" value="deans">Deans of Faculties</option>
          <option key="syndicate" value="syndicate">The Syndicate</option>
          <option key="council" value="council">Academic Council</option>
        </select>
      </div>

      <div id="authorities" className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Administration"
          items={[{ id: 'officers', label: 'Statutory Officers' }, { id: 'deans', label: 'Deans of Faculties' }, { id: 'syndicate', label: 'The Syndicate' }, { id: 'council', label: 'Academic Council' }]}
          activeId={activeTab}
          onSelect={(id) => setActiveTab(id as any)}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">


        {/* TAB 1: STATUTORY OFFICERS */}
        {activeTab === 'officers' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {statutoryOfficers.map((officer) => (
                <div
                  key={officer.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-blue-300 transition-all group"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 shrink-0">
                        {officer.image ? <img
                          src={officer.image}
                          alt={officer.imageAlt || officer.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                        /> : <div className="flex h-full w-full items-center justify-center bg-blue-950 text-xl font-extrabold text-white" aria-label={`Portrait unavailable for ${officer.name}`}>{officer.name.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join('').toUpperCase()}</div>}
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          {officer.designation}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-1 leading-snug">
                          {officer.name}
                        </h3>
                        {officer.nameKn && (
                          <p className="text-xs text-slate-500 font-medium">
                            {officer.nameKn}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 font-light leading-relaxed">
                      {officer.officeAddress}
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                      {officer.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-blue-900 shrink-0" />
                          <span className="truncate">{officer.email}</span>
                        </div>
                      )}
                      {officer.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-blue-900 shrink-0" />
                          <span>{officer.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="text-[11px] text-slate-500">Jnana Bharathi Campus, Bengaluru</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onNavigate(`/administration/officer/${officer.id}`)}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-950 text-white text-xs font-extrabold uppercase tracking-wider hover:bg-red-700 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: DEANS */}
        {activeTab === 'deans' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Deans of Academic Faculties</h2>
              <p className="text-xs text-slate-500 mt-0.5">Appointed in accordance with the Karnataka State Universities Act.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deansOfFaculties.map((dean, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-[11px] font-bold text-blue-900 uppercase bg-blue-100 px-2 py-0.5 rounded">
                    {dean.faculty}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">{dean.deanName}</h4>
                  <p className="text-xs text-slate-600">Department: {dean.dept}</p>
                  <p className="text-[11px] text-slate-500 font-mono">Email: {dean.email}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: THE SYNDICATE */}
        {activeTab === 'syndicate' && (
          <div id="syndicate" className="space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-[.18em] text-amber-700">University Governance</div>
                  <h2 className="text-2xl font-bold text-slate-900 mt-1">Syndicate Members</h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    The Syndicate is the principal executive body of Bangalore University. The member directory below reproduces the names, offices, addresses, telephone numbers and email addresses from the University document supplied for this project.
                  </p>
                </div>
                <div className="shrink-0 inline-flex items-center justify-center px-3 py-2 bg-blue-950 text-white text-[11px] font-extrabold uppercase tracking-wider">
                  {syndicateMembers.length} Members
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {syndicateMembers.map((member) => (
                <article
                  key={member.id}
                  className="bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-300 transition-all"
                >
                  <div className="flex gap-4 p-5 sm:p-6">
                    <div className="w-9 h-9 shrink-0 rounded-full bg-blue-950 text-white grid place-items-center text-xs font-extrabold">
                      {member.id}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">{member.name}</h3>
                      <div className="mt-3 space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <div className="flex gap-2">
                          <MapPin className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                          <span>{member.address}</span>
                        </div>
                        {member.phone && (
                          <div className="flex gap-2">
                            <Phone className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                            <span><strong className="text-slate-800">Phone:</strong> {member.phone}</span>
                          </div>
                        )}
                        {member.email && (
                          <div className="flex gap-2">
                            <Mail className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                            <a href={`mailto:${member.email}`} className="text-blue-900 font-medium break-all hover:underline">
                              <strong className="text-slate-800 no-underline">Email:</strong> {member.email}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ACADEMIC COUNCIL */}
        {activeTab === 'council' && (
          <div id="council" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-xl font-bold text-slate-900">The Academic Council</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              The Academic Council is the supreme academic body responsible for maintaining pedagogical standards, prescribing courses of study, approving Board of Studies recommendations, and regulating examination schemes.
            </p>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2">
              <p><strong>Chairman:</strong> The Vice-Chancellor</p>
              <p><strong>Members:</strong> All Deans of Faculties, Chairpersons of Post-Graduate Departments, Principals of affiliated colleges, and student representatives.</p>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
