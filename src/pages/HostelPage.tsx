import React, { useEffect, useMemo, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ShieldCheck, Utensils, Wifi, BookOpen, Droplets } from 'lucide-react';

interface HostelPageProps { onNavigate: (path: string) => void; }

type HostelSection = 'overview' | 'rules' | 'administration' | 'mens' | 'womens';

const sections: { id: HostelSection; label: string }[] = [
  { id: 'overview', label: 'Hostelling @ BU' },
  { id: 'rules', label: 'Rules & Regulations' },
  { id: 'administration', label: 'Hostel Administration' },
  { id: 'mens', label: "Men's Hostel" },
  { id: 'womens', label: "Women's Hostel" },
];

export const HostelPage: React.FC<HostelPageProps> = ({ onNavigate }) => {
  const initial = (window.location.hash.replace('#','') || 'overview') as HostelSection;
  const [active, setActive] = useState<HostelSection>(sections.some(s => s.id === initial) ? initial : 'overview');
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.replace('#','') as HostelSection;
      if (sections.some(s => s.id === h)) setActive(h);
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const select = (id: HostelSection) => {
    setActive(id);
    window.history.replaceState({}, '', `/official/facilities/hostel#${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const title = useMemo(() => sections.find(s => s.id === active)?.label || 'Hostel', [active]);

  return <div className="institutional-page bg-white min-h-screen">
    <Breadcrumb items={[{label:'Facilities',href:'/facilities'},{label:'Hostel'}]} onNavigate={onNavigate}/>
    <section className="hostel-page-shell">
      <h1 className="hostel-page-title">HOSTEL</h1>
      <div className="hostel-hero" aria-label="Bangalore University hostel">
        <img src="/assets/hostel/hostel-constant.jpg" alt="Bangalore University hostel facilities" />
      </div>
      <div className="hostel-layout">
        <aside className="hostel-side-nav" aria-label="Hostel sections">
          {sections.map(s => <button key={s.id} className={active===s.id?'active':''} onClick={()=>select(s.id)}>{s.label}</button>)}
        </aside>
        <main className="hostel-content">
          <h2>{title}</h2>
          {active==='overview' && <>
            <p>Bangalore University provides residential hostel facilities for postgraduate and Ph.D. scholars at the Jnana Bharathi Campus.</p>
            <p>Separate hostel blocks are available for men and women. The existing university facilities information records five men’s hostel blocks and four women’s hostel blocks.</p>
            <h3>Hostel Facilities</h3>
            <div className="hostel-feature-grid">
              <div><Utensils/><span>Hygienic dining and mess facilities</span></div>
              <div><Wifi/><span>Wi-Fi enabled residential facilities</span></div>
              <div><Droplets/><span>RO purified drinking water and solar water heating</span></div>
              <div><BookOpen/><span>Common reading and recreation spaces</span></div>
              <div><ShieldCheck/><span>Biometric security and CCTV surveillance</span></div>
            </div>
            <p><strong>Location:</strong> Hostel Enclave, Jnana Bharathi Campus</p>
            <p><strong>Administration:</strong> Chief Warden (Hostels)</p>
          </>}
          {active==='rules' && <section className="hostel-rules"><div className="hostel-blue-bar">HOSTEL RULES &amp; REGULATIONS</div><ol>
<li>Students must maintain discipline and follow instructions issued by the Hostel Warden and University authorities.</li>
<li>Residents must carry a valid University/Hostel ID card and produce it when requested.</li>
<li>Hostel entry and exit timings prescribed by the authorities must be strictly followed.</li>
<li>Visitors are permitted only in designated areas and during approved visiting hours.</li>
<li>Ragging, harassment, bullying, violence, or any form of misconduct is strictly prohibited.</li>
<li>Consumption or possession of alcohol, tobacco, narcotic substances, or other prohibited materials inside the hostel premises is strictly prohibited.</li>
<li>Students must keep rooms and common areas clean and must not damage Hostel or University property.</li>
<li>Unauthorized electrical appliances, cooking equipment, or modifications to electrical installations are not permitted in hostel rooms.</li>
<li>Residents must avoid excessive noise and maintain a peaceful environment, particularly during study and night hours.</li>
<li>Students must comply with hostel safety, attendance, leave, mess, and other regulations notified by the University/Hostel authorities from time to time.</li>
</ol></section>}
          {active==='administration' && <div className="hostel-empty-section" />}
          {active==='mens' && <>
            <div className="hostel-blue-bar">MEN'S HOSTEL</div>
            <section className="hostel-subsection">
              <h3>Men’s PG-2 Hostel</h3>
              <div className="hostel-photo-grid hostel-photo-grid-three">
                <img src="/assets/hostel/mens-pg2-01.jpg" alt="Men’s PG-2 Hostel" />
                <img src="/assets/hostel/mens-pg2-02.jpg" alt="Men’s PG-2 Hostel" />
                <img src="/assets/hostel/mens-pg2-03.jpg" alt="Men’s PG-2 Hostel dining facility" />
              </div>
            </section>
            <section className="hostel-subsection">
              <h3>Men’s PG-5 Hostel</h3>
              <div className="hostel-photo-grid">
                <img src="/assets/hostel/mens-pg5-01.jpg" alt="Men’s PG-5 Hostel administration" />
                <img src="/assets/hostel/mens-pg5-02.jpg" alt="Men’s PG-5 Hostel" />
              </div>
            </section>
            <section className="hostel-subsection">
              <h3>Ph.D. / PG Hostel</h3>
              <div className="hostel-photo-grid">
                <img src="/assets/hostel/phd-pg-01.jpg" alt="Ph.D. / PG Hostel dining facility" />
                <img src="/assets/hostel/phd-pg-02.jpg" alt="Ph.D. / PG Hostel" />
              </div>
            </section>
          </>}
          {active==='womens' && <>
            <div className="hostel-blue-bar">WOMEN'S HOSTEL</div>
            <section className="hostel-subsection">
              <h3>Paying Guest Hostel</h3>
              <div className="hostel-photo-grid">
                <img src="/assets/hostel/womens-paying-01.jpg" alt="Women’s Paying Guest Hostel" />
                <img src="/assets/hostel/womens-paying-02.jpg" alt="Women’s Paying Guest Hostel entrance" />
              </div>
            </section>
            <section className="hostel-subsection">
              <h3>Non-Paying Hostel</h3>
              <div className="hostel-photo-grid">
                <img src="/assets/hostel/womens-nonpaying-01.jpg" alt="Women’s Non-Paying Hostel dining facility" />
                <img src="/assets/hostel/womens-nonpaying-02.jpg" alt="Women’s Non-Paying Hostel" />
              </div>
            </section>
          </>}
        </main>
      </div>
    </section>
  </div>;
};
