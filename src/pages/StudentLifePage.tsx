import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  Home, 
  Trophy, 
  Briefcase, 
  HeartHandshake, 
  ShieldAlert, 
  Accessibility, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Download,
  AlertTriangle
} from 'lucide-react';

interface StudentLifePageProps {
  onNavigate: (path: string) => void;
}

export const StudentLifePage: React.FC<StudentLifePageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'hostels' | 'sports' | 'placement' | 'nss' | 'antiragging' | 'grievance'>(() => window.location.hash === '#nss' ? 'nss' : 'hostels');

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Student Life', href: '/student-life' }, { label: activeTab.toUpperCase() }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <Home className="w-3.5 h-3.5" />
            <span>Campus Community & Welfare</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Student Life, Hostels & Support Services
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Residential accommodations, competitive sports pavilion, career recruitment drives, and zero-tolerance safety cells for all university scholars.
          </p>
        </div>
      </div>

      <div className="section-mobile-nav">
        <label htmlFor="section-nav-select">Student Life</label>
        <select id="section-nav-select" value={activeTab} onChange={(e) => setActiveTab(e.target.value as any)}>
          <option key="hostels" value="hostels">Hostels & Mess</option>
          <option key="sports" value="sports">Sports & Gymnasium</option>
          <option key="placement" value="placement">Placement & Careers</option>
          <option key="nss" value="nss">NSS</option>
          <option key="antiragging" value="antiragging">Anti-Ragging & Safety</option>
          <option key="grievance" value="grievance">Student Grievance</option>
        </select>
      </div>

      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Student Life"
          items={[{ id: 'hostels', label: 'Hostels & Mess' }, { id: 'sports', label: 'Sports & Gymnasium' }, { id: 'placement', label: 'Placement & Careers' }, { id: 'nss', label: 'NSS' }, { id: 'antiragging', label: 'Anti-Ragging & Safety' }, { id: 'grievance', label: 'Student Grievance' }]}
          activeId={activeTab}
          onSelect={(id) => setActiveTab(id as any)}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">


        {/* TAB 1: HOSTELS */}
        {activeTab === 'hostels' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-xl font-bold text-slate-900">
                Postgraduate & Ph.D Residential Hostels
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Bangalore University provides well-maintained, secure hostel accommodation for post-graduate students, research scholars, and working women across its Jnana Bharathi campus.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">Men’s Hostel Complexes (JB Campus)</h4>
                  <p className="text-xs text-slate-600">Blocks: Kaveri, Sharavathi, and Netravathi Hostels.</p>
                  <p className="text-[11px] text-slate-500">Capacity: 1,200+ Students • Amenities: Wi-Fi, Solar Water, Sports Court.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">Women’s Hostel Complexes (JB Campus)</h4>
                  <p className="text-xs text-slate-600">Blocks: Saraswathi, Priyadarshini, and Akkamahadevi Hostels.</p>
                  <p className="text-[11px] text-slate-500">Capacity: 1,000+ Students • Amenities: 24/7 Security, Medical Post, Wi-Fi.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SPORTS */}
        {activeTab === 'sports' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Department of Physical Education & Sports</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Equipped with a 400-meter standard track, indoor badminton & table-tennis courts, gymnasium, basketball courts, and swimming pool. Bangalore University regularly produces champions at All India Inter-University athletic meets.
            </p>
          </div>
        )}

        {/* TAB 3: PLACEMENT */}
        {activeTab === 'placement' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Placement & Career Guidance Cell</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Facilitating on-campus recruitments for M.Sc, M.Com, MBA, MCA, and M.Tech students with top multinational tech giants, pharmaceutical corporations, financial institutions, and research labs.
            </p>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
              <p>Director of Placement: placement@bangaloreuniversity.ac.in • Phone: 080-22961055</p>
            </div>
          </div>
        )}


        {/* NSS — content based on the Bangalore University NSS material supplied by the user. */}
        {activeTab === 'nss' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
            <h2 className="text-xl font-bold text-slate-900">National Service Scheme (NSS)</h2>
            <p className="text-sm text-slate-700 leading-relaxed">The National Service Scheme (NSS) Unit of Bangalore University has been active in conducting a variety of social service camps and activities throughout the year.</p>
            <p className="text-sm text-slate-700 leading-relaxed">The NSS Unit received a State Award for outstanding community service for the year 2013-14. In association with SANCHALAN, the NSS Unit observed “Kargil Vijay Diwas” on 27 July 2014, initiated a Bio-Diversity park and planted 257 different species of Garcinia plants in memory of Kargil war martyrs at Jnana Bharathi campus on the occasion of the 15th anniversary of Kargil Vijay Diwas.</p>
            <p className="text-sm text-slate-700 leading-relaxed">It also organized a National Integration Camp during September 2014. In coordination with Bruhat Bangalore Mahanagara Palike, Rajarajeshwari Nagar, the NSS Unit organized a “Swachha BHARATH Abhiyaan - NSS camp” (Clean & Green programme) from 2 October 2014 to 21 October 2014.</p>
            <p className="text-sm text-slate-700 leading-relaxed">To commemorate the birth anniversary of Sardar Vallabhbhai Patel, a “National Unity Day” was organized. In association with the Ministry of Youth Affairs and Sports, Government of India and Nehru Yuva Kendra Sangathan, a “National Integration Camp” was held during March 2015.</p>
          </div>
        )}

        {/* TAB 4: ANTI RAGGING */}
        {activeTab === 'antiragging' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle className="w-8 h-8" />
              <div>
                <h2 className="text-xl font-bold text-slate-900">Zero-Tolerance Anti-Ragging Policy</h2>
                <p className="text-xs text-slate-500">UGC & Supreme Court of India Mandated Safety Directives</p>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Ragging in any form is totally prohibited within Bangalore University campus and affiliated college premises. Any student found guilty will face immediate expulsion, debarment, and criminal prosecution under the Karnataka Education Act.
            </p>

            <div className="p-5 bg-red-50 border border-red-200 rounded-xl space-y-2 text-xs text-red-950">
              <h4 className="font-bold text-sm text-red-900">24x7 Emergency Anti-Ragging Helpline Numbers:</h4>
              <p>• National Anti-Ragging Helpline (Toll-Free): <strong>1800-180-5522</strong></p>
              <p>• University Proctor Desk: <strong>080-22961050</strong></p>
              <p>• Email: <strong>antiragging@bangaloreuniversity.ac.in</strong></p>
            </div>
          </div>
        )}

        {/* TAB 5: GRIEVANCE */}
        {activeTab === 'grievance' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Online Student Grievance Redressal Portal</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Students may submit formal grievances regarding examinations, syllabus completion, hostel services, scholarship disbursements, or discriminatory treatment directly to the university ombudsman.
            </p>
            <button
              onClick={() => alert('Opening Student Grievance Submission Desk')}
              className="px-5 py-2.5 rounded-lg bg-blue-950 text-white font-bold text-xs"
            >
              Lodge New Grievance Ticket
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
