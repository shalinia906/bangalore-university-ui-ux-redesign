import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Building2, 
  ShieldAlert 
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Admissions Enquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Contact', href: '/contact' }, { label: 'Campus Addresses & Directory' }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <Building2 className="w-3.5 h-3.5" />
            <span>Connect with Bangalore University</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Contact & Campus Directory
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Reach the administrative secretariat, departmental chairpersons, examination enquiry desks, and campus security.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Contact University"
          items={[{ id: 'contact', label: 'Contact Information', href: '/contact' }, { id: 'campus-map', label: 'Campus Map & Directions', href: '/campus-map' }, { id: 'administration', label: 'Administration', href: '/administration' }, { id: 'academics', label: 'Academic Departments', href: '/academics' }, { id: 'services', label: 'Online Services', href: '/online-services' }]}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">
        {/* 2 Primary Campuses Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campus 1: Jnana Bharathi */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="inline-block px-2.5 py-1 rounded bg-blue-100 text-blue-950 text-xs font-bold uppercase">
              Principal Campus (1,100 Acres)
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Jnana Bharathi (JB) Campus
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              Housing the Vice-Chancellor Secretariat, Registrar Office, Evaluation Branch, Central Library, and 48 Postgraduate Academic Departments.
            </p>

            <div className="space-y-2 text-xs text-slate-700 pt-2 border-t border-slate-100">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                <span>Mysuru Road, Jnana Bharathi, Bengaluru, Karnataka - 560056</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-900 shrink-0" />
                <span>General Enquiries: 080-22961000 / 22961002</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-900 shrink-0" />
                <span>registrar@bangaloreuniversity.ac.in</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue-900 shrink-0" />
                <span>Office Hours: 10:00 AM – 5:30 PM (Mon to Sat, except 2nd/4th Sat)</span>
              </div>
            </div>
          </div>

          {/* Campus 2: Central College */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="inline-block px-2.5 py-1 rounded bg-amber-100 text-amber-950 text-xs font-bold uppercase">
              Heritage City Campus
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Central College Heritage Campus
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              The historic foundation campus situated in the heart of Bengaluru city with administrative outreach branches.
            </p>

            <div className="space-y-2 text-xs text-slate-700 pt-2 border-t border-slate-100">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <span>Dr. B.R. Ambedkar Veedhi, Bengaluru, Karnataka - 560001</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-800 shrink-0" />
                <span>City Information Desk: 080-22212450</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                <span>citycampus@bangaloreuniversity.ac.in</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-800 shrink-0" />
                <span>Office Hours: 10:00 AM – 5:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enquiry Form and Key Helpline Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Enquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Online Citizen & Student Enquiry Desk
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Submit an inquiry regarding admissions, certificates, syllabus, or general queries.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950 space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm">Enquiry Registered Successfully</h4>
                <p className="text-xs text-slate-600">
                  Your ticket reference #BU-ENQ-{Math.floor(100000 + Math.random() * 900000)} has been logged. University helpdesk will contact you via email.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-3 px-4 py-1.5 rounded-lg bg-emerald-700 text-white font-bold text-xs"
                >
                  Submit Another Query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand Kumar"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. anand@example.com"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Contact Phone No</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Category / Topic *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white"
                    >
                      <option>Admissions Enquiry (PG / Ph.D)</option>
                      <option>Examination & Results Issue</option>
                      <option>Transcript & Degree Verification</option>
                      <option>Hostel & Welfare Queries</option>
                      <option>College Affiliation</option>
                      <option>General Public Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Detailed Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide your query details, register number (if applicable)..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-hidden focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs shadow transition-all flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-amber-400" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Key Officers Directory (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Key Administrative Extensions
            </h3>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Vice-Chancellor Secretariat:</span>
                <span className="text-slate-600">080-22961001 • vc@bangaloreuniversity.ac.in</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Registrar Office:</span>
                <span className="text-slate-600">080-22961003 • registrar@bangaloreuniversity.ac.in</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Registrar (Evaluation) / Exams:</span>
                <span className="text-slate-600">080-22961010 • regeval@bangaloreuniversity.ac.in</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Finance Officer:</span>
                <span className="text-slate-600">080-22961020 • fo@bangaloreuniversity.ac.in</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Dean of Students Welfare (DSW):</span>
                <span className="text-slate-600">080-22961050 • dsw@bangaloreuniversity.ac.in</span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
