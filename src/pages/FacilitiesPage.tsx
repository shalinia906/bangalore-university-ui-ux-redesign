import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionSidebar } from '../components/SectionSidebar';
import { 
  Building2, 
  Library, 
  Trees, 
  Cpu, 
  BookOpen, 
  Stethoscope, 
  Home, 
  Clock, 
  MapPin, 
  Download,
  CheckCircle2
} from 'lucide-react';
import { campusFacilities } from '../data/facilities';

interface FacilitiesPageProps {
  onNavigate: (path: string) => void;
}

const FacilityDetail: React.FC<{kind:string;onNavigate:(path:string)=>void}> = ({kind,onNavigate}) => {
  const common = <img className="fac-constant" src="/assets/facilities/constant.webp" alt="Bangalore University campus" />;
  if(kind==='sports') return <div className="institutional-page bg-slate-50 min-h-screen"><Breadcrumb items={[{label:'Facilities',href:'/facilities'},{label:'Sports'}]} onNavigate={onNavigate}/><div className="fac-detail"><h1 className="fac-title">SPORTS</h1>{common}<section className="fac-section"><h2>Sports at Bangalore University</h2><p>Bangalore University promotes sports and physical activity as an important part of student life. The University encourages participation in games, fitness activities and competitive sporting events, supporting the overall physical well-being, discipline, teamwork and development of students.</p></section></div></div>;
  if(kind==='amenities') return <div className="institutional-page bg-slate-50 min-h-screen"><Breadcrumb items={[{label:'Facilities',href:'/facilities'},{label:'Other Amenities'}]} onNavigate={onNavigate}/><div className="fac-detail"><h1 className="fac-title">OTHER AMENITIES</h1>{common}<section className="fac-section"><h2>Campus Amenities</h2><p>Bangalore University provides supporting campus amenities intended to make academic and campus life more convenient for students, faculty, staff and visitors. These services complement the University’s academic, residential and administrative facilities and contribute to a comfortable and accessible campus environment.</p></section></div></div>;
  if(kind==='guest-house') return <div className="institutional-page bg-slate-50 min-h-screen"><Breadcrumb items={[{label:'Facilities',href:'/facilities'},{label:'Guest House'}]} onNavigate={onNavigate}/><div className="fac-detail"><h1 className="fac-title">UNIVERSITY GUEST HOUSE</h1>{common}<section className="fac-section"><h2>Bangalore University Guest House</h2><img src="/assets/facilities/guest-house.jpg" alt="Bangalore University Guest House" style={{width:'100%',maxHeight:420,objectFit:'cover',borderRadius:12}}/><div className="fac-stats"><div className="fac-stat"><strong>24</strong><span>Total Rooms</span></div><div className="fac-stat"><strong>08</strong><span>VIP A/C Rooms</span></div><div className="fac-stat"><strong>16</strong><span>Ordinary Rooms</span></div></div></section><section className="fac-section"><h2>VIP with A/C Rooms</h2><div className="fac-grid"><div className="fac-card">Double Cot with Bed</div><div className="fac-card">3-Set Cushion Sofa — 01</div><div className="fac-card">Single Sofa — 02</div><div className="fac-card">Teapoy — 01</div><div className="fac-card">Dining Table — 01</div><div className="fac-card">Reading Table — 01</div><div className="fac-card">Cushion Chair — 01</div><div className="fac-card">Dressing Mirror — 01</div></div><div className="fac-gallery two"><img src="/assets/facilities/vip1.jpg" alt="VIP A/C Room seating area"/><img src="/assets/facilities/vip2.jpg" alt="VIP A/C Room bedroom"/></div></section><section className="fac-section"><h2>Ordinary Rooms</h2><div className="fac-grid"><div className="fac-card">Single Cot with Bed — 02</div><div className="fac-card">Reading Table — 01</div><div className="fac-card">Cushion Chair — 01</div><div className="fac-card">Dressing Mirror — 01</div></div></section><section className="fac-section"><h2>T.V. Area with Lounge</h2><div className="fac-gallery"><img src="/assets/facilities/tv2.jpg" alt="Guest House TV lounge"/><img src="/assets/facilities/tv1.jpg" alt="Guest House dining and lounge area"/><img src="/assets/facilities/tv.jpg" alt="Guest House television lounge"/></div></section></div></div>;
  if(kind==='pre-exam') return <div className="institutional-page bg-slate-50 min-h-screen"><Breadcrumb items={[{label:'Facilities',href:'/facilities'},{label:'Pre-Examination Coaching Centre'}]} onNavigate={onNavigate}/><div className="fac-detail"><h1 className="fac-title">PRE-EXAMINATION COACHING CENTRE</h1>{common}<section className="fac-section"><h2>About the Centre</h2><p>The Pre-Examination Coaching Centre conducts coaching classes for UPSC and KPSC competitive examinations.</p><div className="fac-grid"><div className="fac-card"><h3>UPSC Coaching</h3><p>Competitive examination coaching support for aspirants preparing for UPSC examinations.</p></div><div className="fac-card"><h3>KPSC Coaching</h3><p>Competitive examination coaching support for aspirants preparing for KPSC examinations.</p></div></div></section><section className="fac-section"><h2>Director</h2><div className="fac-profile"><div><strong>Dr. R. Sarvamangala</strong><div>Professor, Department of Commerce</div></div></div></section></div></div>;
  if(kind==='auditorium') { const venues=[['Jnana Bharathi Campus',[['Senate Hall','120'],['Prof. Venkatagiri Gowda Memorial Hall','150'],['H. N. Sabhangana (Auditorium)','400']]],['Central College Campus',[['Jnanajyothi Auditorium','1,000'],['Board Room','40'],['Seminar Hall','150'],['Senate Hall','200'],['UVCE Senate Hall','200']]]] as any; return <div className="institutional-page bg-slate-50 min-h-screen"><Breadcrumb items={[{label:'Facilities',href:'/facilities'},{label:'Auditorium - Seminar Complex'}]} onNavigate={onNavigate}/><div className="fac-detail"><h1 className="fac-title">AUDITORIUM &amp; SEMINAR COMPLEX</h1>{common}<section className="fac-section"><h2>Auditorium / Seminar Complex with Infrastructural Facilities</h2><p>Venue capacities are organised campus-wise for quick reference.</p></section>{venues.map((v:any)=><section className="fac-section fac-campus" key={v[0]}><h2>{v[0]}</h2><div className="fac-grid">{v[1].map((x:any)=><div className="fac-card" key={x[0]}><h3>{x[0]}</h3><div className="fac-capacity">{x[1]} seats</div></div>)}</div></section>)}</div></div> }
  const objectives=['To facilitate higher education of visually challenged students through assistive technology and support self-reliance and independence.','To provide a resource ground for teachers and educationists to enhance their capacity to support students with visual disabilities.','To create awareness among employers about the possibilities and capabilities of students with visual disabilities when assistive devices and software are provided.','To facilitate employability by providing a common platform for visually challenged students and the corporate sector.','To teach and promote Braille as a primary tool for reading and writing and improve access to essential information.','To provide accessible Braille books, educational materials and learning tools.','To provide access to Braille-related technology including e-readers, displays and computer software.','To support skills for independence through resources related to daily living, mobility and employment.','To raise awareness about Braille literacy and advocate for accessible services and opportunities.','To offer Braille training for educators, caregivers and professionals.','To create a community where visually impaired individuals, educators and stakeholders can share resources, knowledge and experiences.'];
  return <div className="institutional-page bg-slate-50 min-h-screen"><Breadcrumb items={[{label:'Facilities',href:'/facilities'},{label:'Braille Resource Centre'}]} onNavigate={onNavigate}/><div className="fac-detail"><h1 className="fac-title">BRAILLE RESOURCE CENTRE</h1>{common}<section className="fac-section"><h2>About the Centre</h2><p>Bangalore University set up a Braille Resource Centre at its Central College Campus in February 2012 with the ambition of providing leading assistive technologies for visually challenged students with blindness and low vision studying in its postgraduate departments and affiliated colleges.</p><p>The University seeks to facilitate higher education and help students enter the mainstream of society with self-confidence and dignity, while expanding employment possibilities and contribution to nation building. The Centre serves around 100 visually impaired students from PG departments and affiliated colleges. On 06/07/2022, the Centre shifted to the Jnana Bharathi Campus and is presently housed in the Snehabhavana Building, BUB.</p></section><section className="fac-section"><h2>Objectives</h2><ol className="fac-objectives">{objectives.map(x=><li key={x}>{x}</li>)}</ol></section><section className="fac-section"><h2>Different Units of the Centre</h2><div className="fac-grid"><div className="fac-card"><h3>Electronic Reading Unit</h3><p>Text-reading machines, stand-alone and PC-based reading devices, screen magnification software, video magnifiers and talking-book players support access to educational material across Arts, Commerce, Science, Management, Law and Education.</p></div><div className="fac-card"><h3>Braille Book Production Unit</h3><p>Equipped with two embossers/high-speed Braille printers. English and Kannada content can be translated and printed in Braille.</p></div><div className="fac-card"><h3>Career Counselling / Job Placement Unit</h3><p>Provides information on opportunities, skill development and employability based on students’ aptitude and qualifications.</p></div></div></section><section className="fac-section"><h2>Assistive Technology &amp; Software</h2><div className="fac-grid"><div className="fac-card"><h3>PEARL Instant Open Book</h3><p>Portable reading camera and scanning software that captures printed text and converts it into speech or digital text.</p></div><div className="fac-card"><h3>JAWS for Windows</h3><p>Screen-reading software providing speech and Braille output for blind and visually impaired computer users.</p></div><div className="fac-card"><h3>Duxbury Translation Software</h3><p>Used at the Centre to translate both English and Kannada text into Braille.</p></div><div className="fac-card"><h3>Bonita Mouse Magnifier</h3><p>Screen magnification support for low-vision users to enlarge text and images.</p></div><div className="fac-card"><h3>MAGic Large Print Keyboard</h3><p>Large-print keyboard with additional shortcut buttons to support low-vision computer users.</p></div></div></section><section className="fac-section"><h2>Partnership &amp; Employability Support</h2><p>The Centre collaborates with the <strong>National Federation of the Blind (NFB), Samarthanam Trust and ENABLE INDIA</strong> to organise job profiling, computer and employability training, career workshops, contact classes and placement services. This partnership brings together the educational institution, NGOs and the corporate sector, with the Braille Resource Centre acting as a catalyst for the three-tier linkage.</p></section><section className="fac-section"><h2>Facilities &amp; Student Support</h2><div className="fac-grid"><div className="fac-card"><h3>Financial Aid</h3><p>Scholarship of ₹1,500 per month for PG students and ₹1,200 per month for UG students for ten months, paid in one instalment in an academic year.</p></div><div className="fac-card"><h3>Admission Support</h3><p>3% reservation in PG/UG honours courses for PWD students.</p></div><div className="fac-card"><h3>Hostel Support</h3><p>Free hostel facilities are available.</p></div><div className="fac-card"><h3>Competitive Exam Resources</h3><p>Soft copies of selected UPSC and KPSC question papers with answers for the previous 10 years are available for Braille students.</p></div></div></section><section className="fac-section"><h2>Coordinator</h2><div className="fac-profile"><div><strong>Dr. Kumbinarasaiah S.</strong><div>Assistant Professor · Department of Mathematics · BUB</div></div></div><h3>Coordinator’s Message</h3><div className="fac-quote">“The Braille Resource Centre is more than just a place for learning; it is a gateway to independence and empowerment for individuals with visual impairments. By providing accessible resources, cutting-edge technology, and dedicated support, we strive to ensure that every student has the opportunity to read, learn, and thrive—regardless of their level of sight.”</div></section></div></div>;
};

export const FacilitiesPage: React.FC<FacilitiesPageProps> = ({ onNavigate }) => {
  const detailHash = window.location.hash.replace('#','');
  if (['guest-house','braille','pre-exam','auditorium','sports','amenities'].includes(detailHash)) return <FacilityDetail kind={detailHash} onNavigate={onNavigate} />;
  const [selectedFacility, setSelectedFacility] = useState<string>('All');

  const categories = ['All', 'Library', 'Ecological', 'Instrumentation', 'Cultural', 'Publication', 'Residential', 'Health'];

  const filteredFacilities = campusFacilities.filter(
    (f) => selectedFacility === 'All' || f.category === selectedFacility
  );

  return (
    <div className="institutional-page bg-slate-50 min-h-screen">
      <Breadcrumb
        items={[{ label: 'Facilities', href: '/facilities' }, { label: 'Campus Infrastructure' }]}
        onNavigate={onNavigate}
      />

      {/* Page Title Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest border border-amber-400/30">
            <Building2 className="w-3.5 h-3.5" />
            <span>1,100-Acre Jnana Bharathi Campus</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Campus Facilities, Libraries & Bio-Park
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl font-light leading-relaxed">
            Sprawling academic infrastructure housing over 3.25 lakh library volumes, ecological wildlife preserves, central analytical suites, and healthcare centres.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="institutional-page-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionSidebar
          title="Facilities"
          items={[{ id: 'library', label: 'Library', href: '/facilities#library' }, { id: 'hostels', label: 'Hostels', href: '/student-life#hostels' }, { id: 'sports', label: 'Sports & Gymnasium', href: '/student-life#sports' }, { id: 'campus', label: 'Campus Facilities', href: '/facilities' }]}
          onNavigate={onNavigate}
        />
        <div className="institutional-page-main">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFacility(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedFacility === cat
                  ? 'bg-blue-950 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFacilities.map((facility) => (
            <div
              key={facility.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col md:flex-row hover:shadow-lg transition-all"
            >
              <div className="md:w-5/12 relative h-48 md:h-auto bg-slate-900 shrink-0">
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  {facility.category}
                </span>
              </div>

              <div className="p-5 md:w-7/12 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {facility.name}
                  </h3>
                  <p className="text-xs text-slate-600 font-light leading-relaxed">
                    {facility.description}
                  </p>

                  <div className="space-y-1 text-xs text-slate-500 pt-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{facility.location}</span>
                    </div>
                    {facility.timings && (
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{facility.timings}</span>
                      </div>
                    )}
                  </div>
                </div>

                {facility.features && (
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1">
                    {facility.features.map((f, fI) => (
                      <span
                        key={fI}
                        className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
};
