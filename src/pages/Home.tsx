import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bell, CalendarDays, GraduationCap, Library, ExternalLink, Search, FileText, Building2, FlaskConical, Users, MapPin, X } from 'lucide-react';
import { universityNotifications } from '../data/notifications';
import { universityStats } from '../data/universityData';
import { HomeCampusSlider, officialHomeImages } from '../components/HomeCampusSlider';
import { jnanaBharathiCampusLocations } from '../data/jnanaBharathiCampusLocations';
import { departmentLocations, mainGateLocation } from '../data/departmentLocations';
import { loadCampusMapLocations, type CampusMapLocation } from '../data/campusLocationCms';
import viceChancellorImage from '../assets/home-vice-chancellor.jpeg';

interface HomeProps { onNavigate: (path: string) => void; language: 'EN' | 'KN'; }

const AnimatedStat: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [display, setDisplay] = useState(value === 'A++' ? 'A++' : '0');
  const played = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || played.current) return;
      played.current = true;
      if (value === 'A++') {
        setDisplay('A');
        window.setTimeout(() => setDisplay('A+'), 650);
        window.setTimeout(() => setDisplay('A++'), 1300);
        return;
      }
      const target = Number(value.replace(/[^0-9]/g, ''));
      const suffix = value.includes('+') ? '+' : '';
      const comma = value.includes(',');
      const duration = 2600;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        const formatted = comma ? current.toLocaleString('en-IN') : String(current);
        setDisplay(`${formatted}${progress === 1 ? suffix : ''}`);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <strong ref={ref}>{display}</strong>;
};

const services = [
  ['Admissions', 'Applications, programmes and eligibility', '/admissions', GraduationCap],
  ['Examination', 'Timetables, results and notices', '/examination', FileText],
  ['Academics', 'Faculties, departments and syllabus', '/academics', Building2],
  ['Research', 'Centres, scholars and innovation', '/research', FlaskConical],
  ['Student Services', 'Scholarships, welfare and facilities', '/student-life', Users],
  ['Library', 'Resources, catalogues and e-learning', '/facilities#library', Library],
];

const information = [
  ['University', 'About Bangalore University', '/about'],
  ['Administration', 'Authorities and officers', '/administration'],
  ['Academics', 'Faculties and departments', '/academics'],
  ['Research', 'Research and innovation', '/research'],
  ['Students', 'Student life and welfare', '/student-life'],
  ['Facilities', 'Campus facilities and services', '/facilities'],
];

const viceChancellorMessage = ["In the continuing task of nation building, Bangalore University is trying to promote excellence in higher education for a vibrant and inclusive society through knowledge creation and dissemination. It is making sincere efforts to contribute its mite by providing the right kind of human resources. It is striving hard to impart quality education to meet national and global challenges, towards accomplishing its mission. For students, the degree represents certification of competence, and a passport to advanced education or gainful employment, and livelihood and prosperity. They have an important role to play in the development of the Nation and hence have to handle their future with confidence and capability.", "The University is pursuing the holistic approach as an education bereft of values is meaningless and not worthy of promotion. Education is meant to inculcate right values among students to produce socially sensitive citizens. Thus it encourages not only curricular activities, but also co-curricular, extra-curricular and extension activities.", "Bangalore University took birth in the year 1964 with only 32 colleges and a student population of 16,000. Today, it is one of the largest Universities in the country and in Asia with 350+ affiliated colleges and a student population of about 4.00 Lakhs. It has about 50 post-graduate departments which offer around 75 PG Programmes. The University has 6 specialized Centres and 3 integrated Programmes. It has also 3 University colleges – UVCE, University Law College & University College of Physical Education. It has completed 50th year of its fruitful existence. I can say with legitimate pride that the University has achieved far more than just the modest target set at the time of its inception by producing a trained human resource to serve the country in all walks of life and by contributing to the knowledge base.", "Bangalore University has introduced Choice Based Credit System in all its Under Graduate and Post Graduate programmes, with multiple exit options with multiple degrees in the faculties of Arts, Science and Commerce effective from the academic year 2014-15. For multifaceted development of students, curriculum emphasizes on wide variety of courses to enhance their knowledge in several core courses. Thus the present Post Graduate programmes in subjects have been restructured to implement the Choice Based Credit System Scheme and to introduce an exit option with Honours Degree in the subjects at the end of Istyear of 2nd year PG Programmes, provided the candidate has studied that subject in all the three years of that Under Graduate Programme. The successful completion of II year of the Post Graduate Programme would lead to Masters Degree in the subjects. The restructured Choice Based Credit System scheme makes the product of University at par with the Global practices in terms of academic standards and evaluation strategies, retaining structures of the present Under Graduate & Post Graduate Programmes.", "Our infrastructure is huge with equipped laboratories, highly qualified and motivated faculty, who work with commitment and dedication for the cause of education and research. Our officers and the non-teaching staff work with dedication and commitment. The research output of our post-graduate departments is very good in terms of Ph.D. degrees awarded and research publications in good impact factor journals in India and abroad with a large number of citations. In the recent 49th convocation 204 candidates have received the Ph. D. degrees.", "Post-graduate departments have organized a large number of national and international Seminars and Conferences. The University has been chosen for the Promotion of University Research and Scientific Excellence (PURSE) project of DST, the Govt. of India at a cost of 9.0 Crores for 3 years. It has been offered to the university based on our research output in terms of institutional h-index. A number of sophisticated instruments have been added. Several of our PG departments have also been selected for UGC-Special Assistance and DST-FIST Programmes apart from a large number of sponsored individual faculty research projects from the national funding agencies. In addition to these several thrust areas of our faculty in the PG departments are selected for assistance under CPEPA, Centre with Potential for Excellence in particular areas, with a grant of 4.75 Crores. We also have several innovative Programmes.", "The University Grants Commission has also sanctioned Rs. 21.25 Crores to the University as the 12th Plan grant. The North Eastern Council of Govt. of India has sanctioned a grant of Rs. 14.65 Crores to the University for building a Girls Hostel Complex on our Jnana Bharathi Campus to accommodate about 500 students from the North Eastern region studying in Bangalore. The UVCE, the University Engineering College of the university has received the second phase of TEQIP grant of Rs. 12.5 Crores for improving the academic and research infrastructure.", "Academic tie-ups have been established with several reputed research Institutions/organizations within India and abroad. Our faculty have received number of recognitions and awards such as UGC Research Awards for 6 Teachers, Indo-US (Obama) Fellowship two teachers, Young Scientist Awards, 4 Patents etc. Some of our faculties are the fellows of National Academies.", "Bangalore University Library  has a total collection which exceeds 3,36,000 books and 175 current periodicals, which include 8,554 Thesis and Dissertations. BU Library is getting 7,500 online journals under UGC-INFONET Programme; has extended R3 access of teachers and Ph.D. students.", "Centralized Placement Cell: The University has established a Centralized Placement Cell at Dr. Ambedkar Pre-Examination coaching centre. The Centre will cater to the pre placement training and placement needs of Post Graduate students of Jnana Bharathi Campus.", "Braille Resource Centre: The University has Braille Resource Centre for visually challenged students with disability such as blindness and low vision studying in UG courses in autonomous and affiliated colleges. Presently 163 students are being provided with study material (Txt books and reference books) in the Braille format; CDs of the text books; a monthly scholarship of Rs. 500/- for 10 months. The activities pursued include independent living skills, looking good, staying connected, outreach activities, fun and fitness, kitchen confidence and counseling for motivation and job opportunities.", "SC/ST Cell:&#xA0;&#x54;he SC/ST Cell has been provided with grants of Rs. 6.00 Crores for the welfare of SC/ST students and for implementation of various schemes. Affiliated Degree colleges have been given financial assistance ranging from Rs. 25,000 to Rs. 75,000 for purchase of books for their libraries exclusively for the use of SC/ST students; Scholarships to SC/ST Ph.D., scholars @ Rs. 5,000/- per month for 3 years & @Rs. 8,000/- per month for the next 2 years and Rs. 5,000/- to Rs. 8000/- per annum as contingency expenditure for undertaking field study, study tours, and for attending seminars / conferences / workshops etc.; medical expenses for PG Students, financial assistance for preparation of dissertation/projects reports/thesis for PG and Ph.D. Students. The university is also giving laptops to the SC/ST Ph.D. students.", "Sports and Games: The students of Bangalore University Colleges have excelled not only in studies but also in Sports. The Directorate of Physical Education has successfully conducted Inter-Collegiate Tournament for Men and Women in 74 disciplines. In the above events, Bangalore University sports persons have won 04 Gold, 04 Silver and 02 Bronze medals; Bangalore University was the runners-up in the 2013-14 Aquatic Championship held at Calcutta University and Mr. Rohit Havaldar of Presidency College was the individual champion. He and Mr. Chethan B. (High Jump) of Government First Grade College, K R Puram have been selected for the World University Competitions held at Kazan, Russia, from 6th to 18th July, 2013; In Hockey, Bangalore University Men have qualified for the All India Inter-Zone Hockey Tournament and got the 3rdposition in the South Zone championship. Mr. S. K. Uttappa of St. Josephs Commerce College, Hockey player participated in the London Olympics; Mr. R. N. Suraj of Surana College got selected for the World Universities Badminton championship held at Korea.", "National Service Scheme (NSS)Bhavan: The University has a unique National Service Scheme (NSS)Bhavan on its campus, first of its kind in the country, which can accommodate 300 to 400 NSS Volunteers at a time. The NSS Unit has been very active in conducting variety of social service camps like Blood Donation, Health Checkup, Pulse-polio, Street Plays, Tree plantation, Rain harvesting, AIDS awareness, Environmental issues etc. It has conducted two State Level Pre-Republic Day camp for boys and girls separately during August 2012, and NSS volunteers were selected for the State and South Zone Republic Day parades. In association with the Ministry of Youth Affairs and Sports, Govt. of India, NSS Regional Centre, Bangalore, the NSS Unit has organized a NSS Mega Camp from 29th June to 10th July, 2013, aimed at promoting Volunteerism and Citizenship. 450 NSS Volunteers and Programme Officers from all the States / UTs participated in the Camp.", "UGC Human Resource Development Centre (UGC-HRDC): The UGC Academic Staff College now renamed as UGC Human Resource Development Centre (UGC-HRDC) has shifted to a new building in the Jnana Bharathi Campus. It organizes Orientation Programmes,  Short term courses and Refresher Courses for College and University Teachers. It also organises programmes for Administrators of various Academic Bodies.", "Bio-Park:&#xA0;&#x4F;ur bio-park programme is aimed at preserving the existing eco-system and to develop it as a center for Ecological/Environmental studies and research. It spreads over 650 acres of land on our Jnana Bharathi Campus and has rich bio-diversity.", "Gandhian Study and Research Centre: Gandhian Study and Research Centre is involved in organizing several Programmes for the benefit of students and the general public.", "Babasaheb Dr. B. R. Ambedkar Studies and Research Centre: has organized a number of programmes on the occasions of Babasaheb Dr. B. R. Ambedkars Birth Anniversary, Dhammachakraparivartana and Maha Parinirvana. A National Seminar on  Dr. B. R. Ambedkar philosophy on Depressed Classes was also organized under the title Ambedkar Jnanotsava 2013.", "Campus Security: The BBMP has recently completed the University Road project. The Campus is now priviledged to have very good roads. Appropriate steps have been taken to improve the Campus security. C.C.T.V cameras have been installed at key points with adequate lighting.  5 to 6 ft. height barbed wire fencing on either side of the public roads passing through the campus, restricting the entry of public has been planned.", "The Directorate of Correspondence Courses & Distance Education: of the University is also serving the cause of distance learners.", "The College Development Council: has effectively coordinated with the colleges to submit proposals for various Schemes of UGC during the XII Plan. During the year 2009-12, Colleges were sanctioned grants to conduct UGC sponsored Add-on Courses. Eight new Colleges have been enlisted by UGC under Section 2(f) of the UGC Act entitling them for UGC grants.", "Health Centre: Bangalore University has a Health Centre to meet the immediate health care needs of students, faculty and staff. The University is planning to upgrade the health care facilities with necessary equipments and other infrastructure.", "It is gratifying to note that Bangalore University is ranked No. 15 among the top 50 Universities in India as per Hansa Research Survey  2014 (published in The Week  June 2014). The same survey ranks the University at 5 of the Top 10 Government Universities in South Zone. India Today (June 30, 2014) Ranked Bangalore University at No. 11 among the top 45 Universities in India.", "I have great pleasure in inviting you to this great University to join the family of academic fraternity.", "Vice Chancellor"];

const viceChancellorSectionTitles = [
  'Values & Holistic Education',
  'Growth of Bangalore University',
  'Academic Flexibility & CBCS',
  'Infrastructure, Faculty & Research',
  'Research Excellence & Innovation',
  'Major Grants & Development',
  'Academic Collaborations & Recognition',
  'Library & Digital Resources',
  'Centralized Placement Cell',
  'Braille Resource Centre',
  'SC/ST Student Welfare',
  'Sports & Games',
  'National Service Scheme (NSS)',
  'UGC Human Resource Development Centre',
  'Bio-Park',
  'Gandhian Study & Research Centre',
  'Dr. B. R. Ambedkar Studies & Research Centre',
  'Campus Security',
  'Distance Education',
  'College Development Council',
  'Health Centre',
  'University Rankings',
  'Invitation from the Vice Chancellor'
];


export const Home: React.FC<HomeProps> = ({ onNavigate, language }) => {
  const [showVcMessage,setShowVcMessage]=useState(false);
  const [reachTab,setReachTab]=useState<'contact'|'enquiry'|'directory'|'connectivity'>('contact');
  const [locateTab,setLocateTab]=useState<'google'|'university'|'drone'>('google');
  const [campusLocationIndex,setCampusLocationIndex]=useState(0);
  const savedDepartmentMapLocations=Object.entries(departmentLocations).map(([id,location])=>({
    id:`department-${id}`,
    name:id.replace(/^dept-/,'').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase()),
    address:location.address,
    mapUrl:location.mapUrl
  }));
  const defaultCampusMapLocations:CampusMapLocation[]=[
    {id:'main-gate',name:'Bangalore University Main Gate',address:'Bangalore University Main Gate, Jnana Bharathi Campus, Bengaluru – 560056',mapUrl:mainGateLocation.mapUrl},
    ...jnanaBharathiCampusLocations.map(place=>({...place,id:`campus-${place.id}`})),
    ...savedDepartmentMapLocations
  ].filter((place,index,array)=>array.findIndex(item=>item.mapUrl===place.mapUrl)===index);
  const [allCampusMapLocations,setAllCampusMapLocations]=useState<CampusMapLocation[]>(()=>loadCampusMapLocations(defaultCampusMapLocations));
  React.useEffect(()=>{
    const sync=()=>setAllCampusMapLocations(loadCampusMapLocations(defaultCampusMapLocations));
    window.addEventListener('storage',sync);
    window.addEventListener('bu-campus-locations-updated',sync as EventListener);
    return()=>{window.removeEventListener('storage',sync);window.removeEventListener('bu-campus-locations-updated',sync as EventListener)};
  },[]);
  const selectedCampusLocation=allCampusMapLocations[Math.min(campusLocationIndex,Math.max(0,allCampusMapLocations.length-1))]||defaultCampusMapLocations[0];
  const selectedCampusEmbed=`https://maps.google.com/maps?q=${encodeURIComponent(selectedCampusLocation?.address||'Bangalore University Jnana Bharathi Campus Bengaluru')}&t=k&z=18&output=embed`;
  const latest = universityNotifications.slice(0, 4);
  return (
    <div className="bg-white">
      <HomeCampusSlider />

      <section className="welcome-home-section">
        <div className="welcome-home-inner">
          <h1>Welcome to Bangalore University</h1>
          <div className="welcome-story-card">
            <div className="welcome-story-accent" aria-hidden="true" />
            <div className="welcome-story-content">
              <p className="welcome-lead">Bangalore University is located in the Garden City of Bangalore, aptly hailed as the “I.T. Capital of India”, and was established in July 1964 as an off shoot of the University of Mysore, primarily to include institutions of higher learning located in the metropolitan city of Bangalore and the districts of Bangalore, Kolar and Tumkur, which eventually became a separate University.</p>
              <div className="welcome-highlight-grid" aria-label="Bangalore University milestones">
                <div className="welcome-highlight"><strong>1964</strong><span>University established</span></div>
                <div className="welcome-highlight"><strong>1973</strong><span>Moved to Jnana Bharathi</span></div>
                <div className="welcome-highlight"><strong>1100 Acres</strong><span>Jnana Bharathi campus</span></div>
              </div>
              <div className="welcome-story-columns">
                <p>Soon after its establishment, the University introduced Honours Courses in 1965–66. Since 1964, Bangalore University has grown both in size and strength, bringing together affiliated colleges, P.G. Centres and a rich diversity of programme options.</p>
                <p>In 1973, the University moved to its new ‘Jnana Bharathi’ campus. Today, the campus houses the offices of the Vice Chancellor, Registrar, Registrar (Evaluation), Finance Officer, postgraduate departments, centres of higher learning and important student support services.</p>
              </div>
              <div className="welcome-story-footer">
                <span className="welcome-story-label">Jnana Bharathi Campus · Bengaluru</span>
                <button className="welcome-read-more" onClick={() => onNavigate('/about#about-university')}>Read More <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="vc-home-section"><div className="vc-home-inner"><div className="vc-photo-wrap"><img src={viceChancellorImage} alt="Vice Chancellor" /></div><div className="vc-home-copy"><h2>Vice Chancellor's Message</h2><p>{viceChancellorMessage[0]}</p><button className="vc-read-more" onClick={()=>setShowVcMessage(true)}>Read more <ArrowRight className="w-4 h-4"/></button></div></div></section>

      {showVcMessage&&<div className="vc-modal-backdrop" role="dialog" aria-modal="true" aria-label="Vice Chancellor Message"><div className="vc-modal"><div className="vc-modal-head"><div><p className="eyebrow-dark">Bangalore University</p><h2>Vice Chancellor Message</h2></div><button onClick={()=>setShowVcMessage(false)} aria-label="Close Vice Chancellor message"><X/></button></div><div className="vc-modal-body vc-story-body"><div className="vc-modal-intro vc-story-intro"><img src={viceChancellorImage} alt="Vice Chancellor"/><div><span className="vc-message-label">A MESSAGE OF PURPOSE</span><p>{viceChancellorMessage[0]}</p></div></div><div className="vc-at-glance"><div><strong>1964</strong><span>University established</span></div><div><strong>350+</strong><span>Affiliated colleges</span></div><div><strong>4.00 Lakhs</strong><span>Student population mentioned</span></div><div><strong>50+</strong><span>Post-graduate departments</span></div></div><div className="vc-message-sections">{viceChancellorMessage.slice(1,-1).map((paragraph,i)=><details className="vc-message-card" key={i} open={i<2}><summary><span className="vc-card-number">{String(i+1).padStart(2,'0')}</span><span>{viceChancellorSectionTitles[i]||`University Message ${i+1}`}</span><span className="vc-card-plus">+</span></summary><div className="vc-message-card-copy"><p>{paragraph}</p></div></details>)}</div><p className="vc-message-signoff">– Vice Chancellor</p></div></div></div>}

      <section className="notice-ticker" aria-label="University notices">
        <div className="notice-ticker-label"><Bell className="w-4 h-4" /><span>Notices</span></div>
        <div className="notice-ticker-window">
          <div className="notice-ticker-track">
            {[...universityNotifications.slice(0, 8), ...universityNotifications.slice(0, 8)].map((notice, i) => (
              <button key={`${notice.id || 'notice'}-${i}`} onClick={() => onNavigate('/notifications')} className="notice-ticker-item">
                <span>{notice.title}</span><span className="notice-dot" aria-hidden="true">•</span>
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => onNavigate('/notifications')} className="notice-ticker-all">View all</button>
      </section>

      <section className="section-wrap">
        <div className="section-heading"><div><p className="eyebrow-dark">Online services</p><h2>Quick access</h2></div><button onClick={() => onNavigate('/online-services')} className="text-link">All services <ArrowRight className="w-4 h-4" /></button></div>
        <div className="service-grid">
          {services.map(([title, subtitle, path, Icon]) => { const C = Icon as React.ElementType; return <button key={title as string} onClick={() => onNavigate(path as string)} className="service-card"><div className="service-icon"><C className="w-5 h-5" /></div><div><h3>{title as string}</h3><p>{subtitle as string}</p></div><ArrowRight className="service-arrow w-4 h-4" /></button>; })}
        </div>
      </section>

      <section className="stats-band"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="stats-grid">{universityStats.slice(0, 6).map(s => <div key={s.id} className="stat-item"><AnimatedStat value={s.value} /><span>{s.label}</span></div>)}</div></div></section>

      <section className="section-wrap">
        <div className="section-heading"><div><p className="eyebrow-dark">Explore the university</p><h2>Information by section</h2></div><span className="section-note">Find the information you need without navigating through long pages.</span></div>
        <div className="info-grid">{information.map(([label, title, path]) => <button key={label} onClick={() => onNavigate(path)} className="info-card"><span>{label}</span><h3>{title}</h3><ArrowRight className="w-4 h-4" /></button>)}</div>
      </section>

      <section className="section-wrap pt-0">
        <div className="content-columns">
          <div className="content-panel"><div className="section-heading compact"><div><p className="eyebrow-dark">University updates</p><h2>Latest notifications</h2></div><button onClick={() => onNavigate('/notifications')} className="text-link">View all</button></div><div className="notification-list">{latest.map((n, i) => <button key={n.id || i} onClick={() => onNavigate('/notifications')} className="notification-row"><div className="date-box"><span>{n.date?.split(' ')[0] || '—'}</span><small>{n.date?.split(' ').slice(1).join(' ') || ''}</small></div><div className="notification-copy"><h3>{n.title}</h3><p>{n.category || 'University Notification'}</p></div><ArrowRight className="w-4 h-4 shrink-0" /></button>)}</div></div>
          <div className="content-panel"><div className="section-heading compact"><div><p className="eyebrow-dark">Useful resources</p><h2>Important links</h2></div></div><div className="link-list"><button onClick={() => onNavigate('/admissions')}><GraduationCap /> Admissions</button><button onClick={() => onNavigate('/examination')}><FileText /> Examination & Results</button><a href="https://uucms.karnataka.gov.in" target="_blank" rel="noopener noreferrer"><ExternalLink /> UUCMS Portal</a><button onClick={() => onNavigate('/contact')}><Search /> Contact & Directory</button></div></div>
        </div>
      </section>

      <section className="section-wrap home-photo-gallery">
        <div className="section-heading"><div><p className="eyebrow-dark">Picture gallery</p><h2>Bangalore University Campus</h2></div><button onClick={() => onNavigate('/gallery')} className="text-link">View Gallery <ArrowRight className="w-4 h-4" /></button></div>
        <div className="home-gallery-track">
          {officialHomeImages.slice(0, 8).map((image) => <figure key={image.src} className="home-gallery-card"><img src={image.src} alt={image.alt} /></figure>)}
        </div>
      </section>

      <section className="home-reach-locate">
        <div className="home-reach-locate-grid">
          <div className="home-reach-panel">
            <p className="home-reach-title">TO REACH US</p>
            <div className="home-reach-tabs">
              {([['contact','CONTACT US'],['enquiry','ENQUIRY NUMBERS'],['directory','DIRECTORY'],['connectivity','CONNECTIVITY']] as const).map(([id,label])=><button key={id} className={reachTab===id?'active':''} onClick={()=>setReachTab(id)}>{label}</button>)}
            </div>
            <div className="home-reach-body">
              {reachTab==='contact'&&<div><strong>The Registrar</strong><p>Bangalore University</p><p>Jnana Bharathi Campus</p><p>Bengaluru – 560056</p><p>Karnataka, India</p><button className="home-yellow-btn" onClick={()=>onNavigate('/contact')}>View More</button></div>}
              {reachTab==='enquiry'&&<div><strong>Enquiry Numbers</strong><p>University office and service enquiry contacts.</p><button className="home-yellow-btn" onClick={()=>onNavigate('/official/enquiry-numbers')}>View Enquiry Numbers</button></div>}
              {reachTab==='directory'&&<div><strong>University Directory</strong><p>Browse university offices, departments and administrative contacts through the respective website sections.</p></div>}
              {reachTab==='connectivity'&&<div><strong>Jnana Bharathi Campus</strong><p>Bengaluru – 560056, Karnataka, India</p><a className="home-yellow-btn inline-block" href="https://maps.app.goo.gl/YP2iCDfqsvp1DzFU7" target="_blank" rel="noreferrer">Open Main Gate Map</a></div>}
            </div>
          </div>
          <div className="home-locate-panel">
            <p className="home-reach-title">LOCATE US</p>
            <div className="home-reach-tabs">
              {([['google','GOOGLE MAP'],['university','UNIVERSITY MAP'],['drone','DRONE VIEWS']] as const).map(([id,label])=><button key={id} className={locateTab===id?'active':''} onClick={()=>setLocateTab(id)}>{label}</button>)}
            </div>
            <div className="home-locate-body">
              {locateTab==='google'&&<iframe title="Bangalore University Jnana Bharathi Campus Map" src="https://maps.google.com/maps?q=Bangalore%20University%20Jnana%20Bharathi%20Campus%20Bengaluru&t=m&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>}
              {locateTab==='university'&&<div className="campus-bird-map">
                <div className="campus-bird-map-list">
                  <div className="campus-bird-map-list-head"><strong>Jnana Bharathi Campus</strong><span>{allCampusMapLocations.length} saved locations</span></div>
                  <div className="campus-bird-map-scroll">
                    {allCampusMapLocations.map((place,index)=><button key={place.id} className={campusLocationIndex===index?'active':''} onClick={()=>setCampusLocationIndex(index)}><span>{index+1}</span><div><strong>{place.name}</strong><small>{place.address}</small></div></button>)}
                  </div>
                </div>
                <div className="campus-bird-map-view">
                  <iframe title={`Bird view of ${selectedCampusLocation?.name}`} src={selectedCampusEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
                  <div className="campus-bird-map-caption"><div><strong>{selectedCampusLocation?.name}</strong><p>{selectedCampusLocation?.address}</p></div><a href={selectedCampusLocation?.mapUrl} target="_blank" rel="noreferrer">Open in Maps</a></div>
                </div>
              </div>}
              {locateTab==='drone'&&<div className="home-drone-video"><iframe title="Bangalore University Drone View" src="https://www.youtube.com/embed/3qB4IUT6rs0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
