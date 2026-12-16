export interface OfficialMenuNode {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  children?: OfficialMenuNode[];
  content?: string;
}

export interface OfficialMenuSection {
  id: string;
  label: string;
  href: string;
  children: OfficialMenuNode[];
  content?: string;
}

export const officialMenuSections: OfficialMenuSection[] = [
  {
    id: 'home', label: 'Home', href: '/', children: [],
  },
  {
    id: 'authorities', label: 'Authorities', href: '/official/authorities', children: [
      { id: 'authority-standing-committee', label: 'Standing Committee', href: '/official/authorities/standing-committee' },
      { id: 'authority-syndicate', label: 'Syndicate', href: '/official/authorities/syndicate' },
      { id: 'authority-faculties', label: 'Faculties', href: '/official/authorities/faculties' },
      { id: 'authority-planning-board', label: 'Planning Board', href: '/official/authorities/planning-board' },
    ],
  },
  {
    id: 'administration', label: 'Administrators', href: '/administration', children: [
      { id: 'chancellor', label: 'Chancellor', href: '/administration/officer/chancellor' },
      { id: 'pro-chancellor', label: 'Pro-Chancellor', href: '/administration/officer/pro-chancellor' },
      { id: 'vice-chancellor', label: 'Vice-Chancellor', href: '/administration/officer/vice-chancellor' },
      { id: 'registrar', label: 'Registrar', href: '/administration/officer/registrar' },
      { id: 'registrar-administration', label: 'Registrar (Administration)', href: '/administration/officer/registrar-administration' },
      { id: 'registrar-evaluation', label: 'Controller of Examination', href: '/administration/officer/registrar-eval' },
      { id: 'finance-officer', label: 'Finance Officer', href: '/administration/officer/finance-officer' },
      { id: 'chairperson-coordinator', label: 'Chairperson Coordinator', href: '/official/administration/chairperson-coordinator' },
      { id: 'deans', label: 'Deans', href: '/official/administration/deans' },
      { id: 'principals-directors-officers', label: 'Principals, Directors & Other Officers', href: '/official/administration/principals-directors-other-officers' },
    ],
  },
  {
    id: 'academics', label: 'Academics', href: '/academics', children: [
      { id: 'schools-departments', label: 'Departments', href: '/departments' },
      { id: 'pg-extension-research-centre', label: 'PG Extension & Research Centre', href: '/official/academics/pg-extension-research-centre' },
      { id: 'affiliated-colleges', label: 'Affiliated Colleges', href: '/official/academics/affiliated-colleges' },
      { id: 'research-institutes', label: 'Research Institutes', href: '/official/academics/research-institutes', content: `Bangalore University promotes research, innovation and interdisciplinary academic activity through its departments, research centres and recognised research initiatives. The University supports advanced study, collaborative research, doctoral programmes and scholarly activities across diverse disciplines, providing an academic environment for researchers, faculty members and students to pursue meaningful research and contribute to knowledge development.` },
      {
        id: 'cdoe',
        label: 'Centre for Distance and Online Education (CDOE)',
        href: '/official/academics/cdoe',
        content: `About
The Centre for Distance and Online Education (CDOE) at Bangalore University is the department responsible for providing distance and online higher education programs. Based on available information, the center is located in Bengaluru, Karnataka, and offers various courses through its distance education mode.

Bangalore University's existing institutional material also identifies its distance-learning function as the Directorate of Correspondence Courses & Distance Education and describes it as serving the cause of distance learners.

Director
Dr. Muralidhara B L
Senior Professor, Department of Computer Applications

Note
This page retains the current project title “Centre for Distance and Online Education (CDOE)” while preserving the verified Bangalore University wording available in the project source material. No third-party CDOE portal or Periyar University information has been used.`
      },
      { id: 'constituent-colleges', label: 'Constituent Colleges', href: '/official/academics/constituent-colleges' },
      { id: 'ugc-mmttc', label: 'UGC-MMTTC', href: 'https://mmttcbub.ac.in/', external: true },
    ],
  },
  {
    id: 'research', label: 'Research', href: '/research', children: [
      { id: 'research-admission-regulations', label: 'Admission & Regulations', href: '/official/research/admission-regulations' },
      { id: 'research-distinctiveness', label: 'Distinctiveness', href: '/official/research/distinctiveness' },
      { id: 'research-projects', label: 'Projects', href: '/official/research/projects' },
      { id: 'research-publications', label: 'Publications', href: '/official/research/publications' },
      { id: 'research-ugc-projects', label: 'UGC Projects', href: '/official/research/ugc-projects' },
      { id: 'research-phd-enrolment', label: 'Ph.D. Enrollment', href: '/official/research/phd-enrolment' },
      { id: 'research-phd-thesis-status', label: 'Ph.D. Thesis Status', href: '/official/research/phd-thesis-status' },
      { id: 'research-university-journal', label: 'University Journal', href: '/official/research/university-journal' },
    ],
  },
  {
    id: 'facilities', label: 'Facilities', href: '/facilities', children: [
      { id: 'hostel-facility', label: 'Hostel', href: '/official/facilities/hostel' },
      { id: 'sports', label: 'Sports', href: '/facilities#sports' },
      { id: 'guest-house', label: 'Guest House', href: '/facilities#guest-house' },
      { id: 'braille-resource-centre', label: 'Braille Resource Centre', href: '/facilities#braille' },
      { id: 'pre-exam-coaching', label: 'Pre-Examination Coaching Centre', href: '/facilities#pre-exam' },
      { id: 'auditorium-seminar', label: 'Auditorium - Seminar Complex', href: '/facilities#auditorium' },
      { id: 'other-amenities', label: 'Other Amenities', href: '/facilities#amenities' },
    ],
  },
  {
    id: 'centres', label: 'Centres', href: '/official/centres', children: [
      { id: 'centres-jagajeevan-ram', label: 'Jagajeevan Ram Study Centre', href: '/official/centres/jagajeevan-ram-study-centre' },
      { id: 'centres-basavalingappa', label: 'Basavalingappa Study Centre', href: '/official/centres/basavalingappa-study-centre' },
      { id: 'centres-allampalli-venkataraman', label: 'Allampalli Venkataraman Chair', href: '/official/centres/allampalli-venkataraman-chair' },
      { id: 'centres-ambedkar-studies', label: 'Centre for Ambedkar Studies', href: '/official/centres/centre-for-ambedkar-studies' },
      { id: 'centres-skill-development', label: 'Skill Development Centre', href: '/official/centres/skill-development-centre' },
      { id: 'centres-mmtc', label: 'Malaviya Mission Teacher Training Centre (MMTTC)', href: 'https://mmttcbub.ac.in/', external: true },
      { id: 'centres-yoga', label: 'Centre for Yoga Studies', href: '/official/centres/centre-for-yoga-studies' },
      { id: 'centres-gandhian', label: 'Centre for Gandhian Studies', href: '/official/centres/centre-for-gandhian-studies' },
    ],
  },
  {
    id: 'students', label: 'Students', href: '/official/students', children: [
      { id: 'students-programmes', label: 'Programmes', href: '/official/students/programmes' },
      { id: 'students-admission', label: 'Admission', href: '/admissions' },
      { id: 'students-scholarships', label: 'Scholarships and Fellowships', href: '/official/students/scholarships-and-fellowships' },
      { id: 'students-cbcs', label: 'Choice Based Credit System', href: '/official/students/choice-based-credit-system' },
      { id: 'students-syllabus', label: 'Syllabus', href: '/official/students/syllabus' },
      { id: 'students-examinations', label: 'Examinations', href: '/examination' },
      { id: 'students-results', label: 'Results', href: '/examination#results' },
      { id: 'students-placements', label: 'Placements', href: '/official/facilities/placement-cell' },
      { id: 'students-international', label: 'International Students Support', href: '/student-life#international' },
      { id: 'students-alumni', label: 'Alumni', href: '/official/alumni' },
      { id: 'students-academic-calendar', label: 'Academic Calendar', href: '/official/students/academic-calendar' },
      { id: 'students-cdoe', label: 'Centre for Distance and Online Education (CDOE)', href: '/official/academics/cdoe' },
      { id: 'students-swayam', label: 'SWAYAM', href: '/official/students/swayam' },
      { id: 'students-nad', label: 'NAD', href: '/student-life#nad' },
      { id: 'students-nss', label: 'NSS', href: '/student-life#nss' },
      { id: 'students-club', label: 'Students Club', href: '/official/students/students-club' },
      { id: 'students-yrc', label: 'YRC', href: '/student-life#nss' },
      { id: 'students-ombudsperson', label: 'Ombudsperson (SGRC)', href: '/official/students/ombudsperson-sgrc' },
    ],
  },
  {
    id: 'cells', label: 'Cells', href: '/official/cells', children: [
      // Pass 144: the former Facilities > Unit Cell/Offices entries now live directly
      // under CELLS. Their original routes are intentionally retained so no page data,
      // images, documents, or functionality is altered by the menu restructure.
      { id: 'cells-empowerment-differently-abled', label: 'Empowerment Cell for Differently Abled', href: '/official/facilities/empowerment-cell-differently-abled' },
      { id: 'cells-prasaranga-printing-press', label: 'Prasaranga and Printing Press', href: '/official/facilities/prasaranga-printing-press' },
      { id: 'cells-sparsh-gender-discrimination', label: 'Sparsh & Gender Discrimination', href: '/official/facilities/sparsh-gender-discrimination' },
      { id: 'cells-it-centre', label: 'IT Centre', href: '/official/facilities/it-centre' },
      { id: 'cells-bio-park', label: 'Bio-Park', href: '/official/facilities/bio-park' },
      { id: 'cells-statistical-cell', label: 'Statistical Cell', href: '/official/facilities/statistical-cell' },
      { id: 'cells-equal-opportunities', label: 'Equal Opportunities Cell', href: '/official/facilities/equal-opportunities-cell' },
      { id: 'cells-minorities-cell', label: 'Minorities Cell', href: '/official/facilities/minorities-cell' },
      { id: 'cells-planning-monitoring-evaluation', label: 'Planning, Monitoring & Evaluation Board', href: '/official/facilities/planning-monitoring-evaluation-board' },
      { id: 'cells-sc-st', label: 'SC/ST Cell', href: '/official/facilities/sc-st-cell' },
      { id: 'cells-placement', label: 'Placement Cell', href: '/official/facilities/placement-cell' },
      { id: 'cells-college-development-council', label: 'College Development Council', href: '/official/facilities/college-development-council' },
      { id: 'cells-iqac', label: 'IQAC', href: '/about#iqac' },
      { id: 'cells-ipr', label: 'IPR Cell', href: '/official/cells/ipr-cell' },
      { id: 'cells-women', label: 'Women Cell', href: '/official/cells/women-cell' },
      { id: 'cells-antiragging', label: 'Anti-Ragging Cell', href: '/student-life#anti-ragging' },
      { id: 'cells-cm', label: 'University CM Cell', href: '/official/cells/university-cm-cell' },
      { id: 'cells-icc', label: 'Internal Complaints Committee', href: '/student-life#icc' },
    ],
  },
  {
    id: 'links', label: 'Links', href: '/official/links', children: [
      { id: 'links-study-in-india', label: 'Study in India', href: 'https://studyinindia.gov.in/', external: true },
      { id: 'links-certificate-verification', label: 'Certificate Verification', href: 'https://nad.digilocker.gov.in/', external: true },
      { id: 'links-employee-login', label: 'Employee Login', href: '/official/links/employee-login', content: 'Employee Login provides access to authorised University employee services. The University-specific login destination should be maintained here only after the official service URL is verified.' },
      { id: 'links-faculty-profile-login', label: 'Faculty Profile Login', href: '/faculty-staff' },
      { id: 'links-herbal-garden', label: 'Herbal Garden', href: '/official/links/herbal-garden', content: 'The Herbal Garden section provides information related to the University’s herbal and medicinal plant initiatives. Verified University content and notices can be maintained on this page.' },
      { id: 'links-iic', label: 'Institution Innovation Council', href: '/official/links/institution-innovation-council', content: 'The Institution Innovation Council section is intended for verified University information, activities, programmes and notices relating to innovation and entrepreneurship.' },
      { id: 'links-pensioner-login', label: 'Pensioner Login', href: '/official/links/pensioner-login', content: 'Pensioner Login provides access information for authorised pension-related University services. The official service destination should be linked here once verified.' },
      { id: 'links-skill-development', label: 'Skill Development', href: '/official/centres/skill-development-centre' },
      { id: 'links-research-park', label: 'University Research Park', href: '/official/links/university-research-park', content: 'The University Research Park section is reserved for verified information about University research, innovation, collaboration and related facilities.' },
      { id: 'links-academic-calendar', label: 'Academic Calendar', href: '/official/students/academic-calendar' },
      { id: 'links-prospectus', label: 'Prospectus', href: '/admissions#prospectus' },
      { id: 'links-annual-reports', label: 'Annual Reports', href: '/official/about-bu/annual-reports' },
      { id: 'links-audit-reports', label: 'Audit Reports', href: '/official/links/audit-reports', content: 'Audit Reports provides access to verified University audit-related reports and documents when published. University-owned documents should be hosted locally with View PDF and Download PDF options.' },
      { id: 'links-events', label: 'Events', href: '/official/picture-gallery/events' },
      { id: 'links-recruitment', label: 'Recruitment', href: '/official/information-corner/recruitment' },
      { id: 'links-rti', label: 'RTI', href: '/official/information-corner/rti' },
      { id: 'links-photo-gallery', label: 'Photo Gallery', href: '/official/picture-gallery' },
      { id: 'links-financial-data', label: 'Financial Data', href: '/official/links/financial-data', content: 'Financial Data provides access to verified University financial information and published documents. University-owned documents should be maintained locally when available.' },
      { id: 'links-forms', label: 'Forms', href: '/official/links/forms', content: 'Forms provides a central location for verified Bangalore University forms and downloadable documents. University-owned forms should be stored locally rather than redirecting to the previous website.' },
    ],
  },
  {
    id: 'enquiry-numbers-main', label: 'Enquiry Numbers', href: '/contact#enquiry', children: [],
  },
  {
    id: 'online-payments', label: 'Online Payments', href: '/online-payment', children: [
      { id: 'online-fee-payments', label: 'Online Fee Payments', href: '/online-payment' },
      { id: 'online-rent-payment', label: 'Online Payment Portal : Rent', href: 'https://buofc.inhawk.com', external: true },
    ],
  },
  {
    id: 'picture-gallery', label: 'Picture Gallery', href: '/official/picture-gallery', children: [
      { id: 'gallery-overview', label: 'Picture Gallery', href: '/official/picture-gallery' },
      { id: 'campus-gallery', label: 'Campus', href: '/official/picture-gallery/campus' },
      { id: 'events-gallery', label: 'Events', href: '/official/picture-gallery/events' },
    ],
  },
  {
    id: 'contact-us', label: 'Contact Us', href: '/contact', children: [
      { id: 'contact-details', label: 'Contact Details', href: '/contact' },
      { id: 'campus-map', label: 'Campus Map & Directions', href: '/campus-map' },
      { id: 'enquiry-numbers', label: 'Enquiry Numbers', href: '/contact#enquiry' },
    ],
  },
  {
    id: 'bu-news', label: 'BU News', href: '/official/bu-news', children: [
      { id: 'latest-bu-news', label: 'Latest BU News', href: '/official/bu-news' },
      { id: 'news-archive', label: 'News Archive', href: '/official/bu-news/archive' },
    ],
  },
];

export const findOfficialMenuNode = (id: string): OfficialMenuNode | OfficialMenuSection | undefined => {
  for (const section of officialMenuSections) {
    if (section.id === id) return section;
    const walk = (nodes: OfficialMenuNode[]): OfficialMenuNode | undefined => {
      for (const node of nodes) {
        if (node.id === id) return node;
        if (node.children) {
          const match = walk(node.children);
          if (match) return match;
        }
      }
      return undefined;
    };
    const match = walk(section.children);
    if (match) return match;
  }
  return undefined;
};
