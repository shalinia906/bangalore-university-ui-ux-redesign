import { NavItem } from '../types';

export const navigationItems: NavItem[] = [
  {
    id: 'about',
    label: 'About BU',
    labelKn: 'ವಿಶ್ವವಿದ್ಯಾಲಯದ ಬಗ್ಗೆ',
    href: '/about',
    megaMenu: {
      columns: [
        {
          title: 'University Profile',
          items: [
            { title: 'About Bangalore University', subtitle: 'Genesis & 60+ Years of Legacy', href: '/about#overview' },
            { title: 'Vision & Mission', subtitle: 'Jnanam Vijnana Sahitam', href: '/about#vision-mission' },
            { title: 'NAAC A++ Accreditation', subtitle: 'First Public Univ in Karnataka (3.75 CGPA)', href: '/about#naac' },
            { title: 'History & Milestones', subtitle: '1964 to 2026 Timeline', href: '/about#timeline' },
            { title: 'Campus Profile (1100 Acres)', subtitle: 'Jnana Bharathi & Central College', href: '/about#campus' },
          ],
        },
        {
          title: 'Governance & Bodies',
          items: [
            { title: 'Statutory Authorities', subtitle: 'The Syndicate & Academic Council', href: '/administration#authorities' },
            { title: 'Internal Quality Assurance (IQAC)', subtitle: 'Quality initiatives & AQAR reports', href: '/about#iqac' },
            { title: 'RTI (Right to Information)', subtitle: 'Public Information Officers & Disclosures', href: '/about#rti' },
            { title: 'Acts & Statutes', subtitle: 'Karnataka State Universities Act', href: '/about#statutes' },
            { title: 'Annual Reports', subtitle: 'Financial & Academic Progress Reports', href: '/about#reports' },
          ],
        },
        {
          title: 'Key Units & Publications',
          items: [
            { title: 'Prasaranga Publications', subtitle: 'Scholarly Books & Sales Counter', href: '/facilities#prasaranga' },
            { title: 'Bio-Park & Environment', subtitle: '1100-Acre Biodiversity Habitat', href: '/facilities#biopark' },
            { title: 'Gandhi Bhavan', subtitle: 'Centre for Gandhian Studies & Research', href: '/facilities#gandhibhavan' },
            { title: 'Constituent Colleges', subtitle: 'University Law College & UVCE legacy', href: '/about#constituent' },
          ],
        },
      ],
      featured: {
        title: 'NAAC "A++" Grade Distinction',
        description: 'Bangalore University has been conferred with prestigious NAAC A++ Grade (CGPA 3.75) in its 4th assessment cycle.',
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80',
        href: '/about#naac',
        ctaText: 'View Accreditation',
      },
    },
  },
  {
    id: 'administration',
    label: 'Administration',
    labelKn: 'ಆಡಳಿತ',
    href: '/administration',
    megaMenu: {
      columns: [
        {
          title: 'Principal Officers',
          items: [
            { title: 'Chancellor (Hon. Governor)', subtitle: 'Governor of Karnataka', href: '/administration#chancellor' },
            { title: 'Pro-Chancellor (Hon. Minister)', subtitle: 'Higher Education Minister, Karnataka', href: '/administration#pro-chancellor' },
            { title: 'Vice-Chancellor', subtitle: 'Prof. C. Shivaraju', href: '/administration#vice-chancellor' },
            { title: 'Registrar (Administration)', subtitle: 'Administration & Governance', href: '/administration#registrar' },
            { title: 'Controller of Examination', subtitle: 'Examinations, Valuations & Results', href: '/administration/officer/registrar-eval' },
            { title: 'Finance Officer', subtitle: 'Financial Affairs & Budgeting', href: '/administration#finance' },
          ],
        },
        {
          title: 'Academic Leadership',
          items: [
            { title: 'Deans of Faculties (6)', subtitle: 'Science, Arts, Commerce, Edu, Law, Engg', href: '/administration#deans' },
            { title: 'Directors & Special Officers', subtitle: 'CDC, PMEB, IQAC, Student Welfare', href: '/administration#directors' },
            { title: 'University Librarian', subtitle: 'Prof. K.K. Seetharama Library System', href: '/facilities#library' },
            { title: 'Director of Physical Education', subtitle: 'Sports & Inter-University Events', href: '/student-life#sports' },
          ],
        },
      ],
      featured: {
        title: 'Message from the Vice-Chancellor',
        description: '"We are committed to nurturing intellectual rigor, research innovation, and societal harmony across all departments."',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80',
        href: '/administration#vice-chancellor',
        ctaText: 'Read VC Desk',
      },
    },
  },
  {
    id: 'academics',
    label: 'Academics',
    labelKn: 'ಶೈಕ್ಷಣಿಕ',
    href: '/academics',
    megaMenu: {
      columns: [
        {
          title: 'Faculties & Schools',
          items: [
            { title: 'Faculty of Science', subtitle: 'Physics, Chemistry, Computer Science, Bio etc.', href: '/academics?faculty=Science' },
            { title: 'Faculty of Arts', subtitle: 'Kannada, English, History, Economics, Sociology', href: '/academics?faculty=Arts' },
            { title: 'Faculty of Commerce & Mgmt', subtitle: 'M.Com, MBA, Finance, Global Business', href: '/academics?faculty=Commerce' },
            { title: 'Faculty of Education', subtitle: 'B.Ed, M.Ed, Physical Education (B.P.Ed)', href: '/academics?faculty=Education' },
            { title: 'Faculty of Law', subtitle: 'University Law College (LL.B, LL.M, Ph.D)', href: '/academics?faculty=Law' },
            { title: 'Faculty of Engineering', subtitle: 'Postgraduate Technical Programs', href: '/academics?faculty=Engineering' },
          ],
        },
        {
          title: 'Programs & Curricula',
          items: [
            { title: 'Postgraduate Programs (50+)', subtitle: 'M.Sc, M.A, M.Com, MCA, MBA, MSW', href: '/academics#pg' },
            { title: 'Undergraduate Programs', subtitle: 'B.A, B.Sc, B.Com, BBA, BCA, B.Ed', href: '/academics#ug' },
            { title: 'Ph.D & Doctoral Studies', subtitle: '42 Ph.D Research Departments', href: '/research#phd' },
            { title: 'Integrated Master Programs', subtitle: '5-Year Integrated Science & Social Sciences', href: '/academics#integrated' },
            { title: 'Diploma & Certificate Courses', subtitle: 'Skill-oriented & Professional Certifications', href: '/academics#diploma' },
          ],
        },
        {
          title: 'Academic Resources',
          items: [
            { title: 'Syllabus & NEP 2020 Scheme', subtitle: 'Download latest revised course syllabi', href: '/academics#syllabus' },
            { title: 'Academic Calendar 2026-27', subtitle: 'Term dates, vacations, and exam dates', href: '/academics#calendar' },
            { title: 'UUCMS Portal', subtitle: 'Unified Univ College Management System', href: 'https://uucms.karnataka.gov.in', isExternal: true, badge: 'Official' },
            { title: 'SWAYAM & MOOCs', subtitle: 'Online credit transfer & e-learning', href: '/academics#online-courses' },
          ],
        },
      ],
      featured: {
        title: 'Revised NEP & PG Curriculum',
        description: 'Explore the latest approved syllabus, choice based credit system (CBCS), and academic guidelines for all semesters.',
        image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
        href: '/academics#syllabus',
        ctaText: 'Download Syllabus',
      },
    },
  },
  {
    id: 'admissions',
    label: 'Admissions',
    labelKn: 'ಪ್ರವೇಶಾತಿ',
    href: '/admissions',
    badge: '2026–27',
    megaMenu: {
      columns: [
        {
          title: 'Admissions 2026–27',
          items: [
            { title: 'Postgraduate Admissions (PG)', subtitle: 'Centralized PG Merit Application Portal', href: '/admissions#pg' },
            { title: 'Ph.D Entrance Test & Admission', subtitle: 'Research fellowship & admission notification', href: '/admissions#phd' },
            { title: 'Undergraduate (UG) via UUCMS', subtitle: 'State centralized degree admissions', href: '/admissions#ug' },
            { title: 'Foreign / NRI Student Admissions', subtitle: 'International Students Information Cell', href: '/admissions#international' },
            { title: 'Integrated 5-Year Master Courses', subtitle: 'Science, Economics & Law entrance', href: '/admissions#integrated' },
          ],
        },
        {
          title: 'Guidelines & Assistance',
          items: [
            { title: 'Eligibility Criteria & Seat Matrix', subtitle: 'Reservation roster & quotas', href: '/admissions#eligibility' },
            { title: 'Fee Structure & Online Payment', subtitle: 'Approved university tuition & exam fee tables', href: '/admissions#fees' },
            { title: 'Prospectus 2026-27 (PDF)', subtitle: 'Complete courses & campus prospectus', href: '/admissions#prospectus' },
            { title: 'Admission Helpdesk & FAQs', subtitle: 'Helpline: 080-22961000 | Counseling guidance', href: '/admissions#helpdesk' },
          ],
        },
      ],
      featured: {
        title: 'PG Admissions 2026–27 Open',
        description: 'Online application submissions for PG Courses (M.Sc, M.A, M.Com, MBA, MCA, M.Ed, LL.M) are now active.',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
        href: '/admissions',
        ctaText: 'Apply Online',
      },
    },
  },
  {
    id: 'research',
    label: 'Research',
    labelKn: 'ಸಂಶೋಧನೆ',
    href: '/research',
    megaMenu: {
      columns: [
        {
          title: 'Research Ecosystem',
          items: [
            { title: 'Research & Development (R&D) Cell', subtitle: 'Grants, Consultancy & Ethics Committee', href: '/research#rd-cell' },
            { title: 'Ph.D Regulations & Directorate', subtitle: 'Doctoral research guidelines & thesis tracker', href: '/research#phd-guidelines' },
            { title: 'Funded Research Projects', subtitle: 'DST-PURSE, UGC-SAP, DBT, CSIR, ICSSR', href: '/research#funded-projects' },
            { title: 'Patents & Intellectual Property (IPR)', subtitle: 'Patents granted & technology transfers', href: '/research#patents' },
          ],
        },
        {
          title: 'Innovation & Central Facilities',
          items: [
            { title: 'Incubation & Startup Centre', subtitle: 'Student entrepreneurship & seed funding', href: '/research#incubation' },
            { title: 'Central Instrumentation Centre (USIC)', subtitle: 'High-end analytical facilities (NMR, SEM, XRD)', href: '/facilities#usic' },
            { title: 'Research Journals & Publications', subtitle: 'Bangalore University Research Gazette', href: '/research#publications' },
            { title: 'MoUs & Collaborations', subtitle: 'National & International Research Tie-ups', href: '/research#collaborations' },
          ],
        },
      ],
      featured: {
        title: 'DST-PURSE & State Research Grants',
        description: 'Over ₹50+ Crores in active multidisciplinary research grants spanning nanoscience, life sciences, and AI informatics.',
        image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
        href: '/research',
        ctaText: 'Explore Research',
      },
    },
  },
  {
    id: 'student-life',
    label: 'Student Life',
    labelKn: 'ವಿದ್ಯಾರ್ಥಿ ಜೀವನ',
    href: '/student-life',
    megaMenu: {
      columns: [
        {
          title: 'Welfare & Amenities',
          items: [
            { title: 'University Hostels', subtitle: 'Boys & Girls Hostels with Wi-Fi & mess', href: '/student-life#hostels' },
            { title: 'Directorate of Student Welfare', subtitle: 'Scholarships, mentorship & insurance', href: '/student-life#welfare' },
            { title: 'Health Centre & Insurance', subtitle: '24x7 medical clinic, ambulance & pharmacy', href: '/facilities#health' },
            { title: 'Placement & Career Guidance Cell', subtitle: 'Campus recruitment & skill development', href: '/student-life#placement' },
            { title: 'NSS & Red Cross Wings', subtitle: 'Community outreach & social service', href: '/student-life#nss' },
          ],
        },
        {
          title: 'Support & Grievances',
          items: [
            { title: 'Anti-Ragging Committee & Squad', subtitle: 'Zero tolerance policy & toll-free helpline', href: '/student-life#anti-ragging' },
            { title: 'Internal Complaints Committee (ICC)', subtitle: 'Prevention of Sexual Harassment', href: '/student-life#icc' },
            { title: 'Equal Opportunity Cell (EOC)', subtitle: 'SC/ST/OBC/Minorities support cell', href: '/student-life#eoc' },
            { title: 'Differently-Abled Support & Braille', subtitle: 'Braille Resource Centre & accessibility', href: '/facilities#braille' },
            { title: 'Student Grievance Redressal Portal', subtitle: 'Online ticketing for academic grievances', href: '/student-life#grievance' },
          ],
        },
      ],
      featured: {
        title: 'Active Vibrant Campus Life',
        description: 'Jnana Bharathi campus hosts annual cultural festivals, inter-collegiate tournaments, and 50+ student hobby clubs.',
        image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=600&q=80',
        href: '/student-life',
        ctaText: 'Student Portals',
      },
    },
  },
  {
    id: 'facilities',
    label: 'Facilities',
    labelKn: 'ಸೌಲಭ್ಯಗಳು',
    href: '/facilities',
    megaMenu: {
      columns: [
        {
          title: 'Campus Infrastructure',
          items: [
            { title: 'University Central Library', subtitle: '3.25 Lakh+ Volumes & e-Journals', href: '/facilities#library' },
            { title: 'Bio-Park & Forestry Zone', subtitle: '1,100-Acre Ecological Preserve', href: '/facilities#biopark' },
            { title: 'Science Instrumentation (USIC)', subtitle: 'NMR, FE-SEM, XRD & Analytical Suites', href: '/facilities#usic' },
            { title: 'Gandhi Bhavan', subtitle: 'Centre for Gandhian Studies', href: '/facilities#gandhibhavan' },
            { title: 'Prasaranga Publications', subtitle: 'University Press & Book Counter', href: '/facilities#prasaranga' },
          ],
        },
        {
          title: 'Amenities & Services',
          items: [
            { title: 'PG Men & Women Hostels', subtitle: 'Wi-Fi enabled campus residences', href: '/facilities#hostels' },
            { title: 'University Health Centre', subtitle: '24/7 Outpatient & Ambulance clinic', href: '/facilities#health' },
            { title: 'Indoor & Outdoor Sports Stadium', subtitle: 'Gymnasium, Athletic track & Courts', href: '/student-life#sports' },
            { title: 'University Guest House', subtitle: 'Official visiting scholar accommodation', href: '/facilities#guesthouse' },
            { title: 'Day Care Centre & Creche', subtitle: 'Campus child-care support facility', href: '/facilities#creche' },
          ],
        },
      ],
      featured: {
        title: 'Central Library System',
        description: 'Over 3.25 Lakh books, Shodhganga e-theses, and 24/7 competitive exams study wing.',
        image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
        href: '/facilities#library',
        ctaText: 'Explore Facilities',
      },
    },
  },
  {
    id: 'examination',
    label: 'Examination',
    labelKn: 'ಪರೀಕ್ಷೆಗಳು',
    href: '/examination',
    badge: 'Results',
    megaMenu: {
      columns: [
        {
          title: 'Results & Certificates',
          items: [
            { title: 'Semester Examination Results', subtitle: 'UG, PG & Professional Examination Results', href: '/examination#results' },
            { title: 'Revaluation & Retotaling Portal', subtitle: 'Online application for photocopy & re-check', href: '/examination#revaluation' },
            { title: 'Consolidated Marks Card', subtitle: 'Application for official transcript', href: '/examination#transcripts' },
            { title: 'Convocation & Degree Certificate', subtitle: 'Annual convocation registration', href: '/examination#convocation' },
          ],
        },
        {
          title: 'Schedules & Regulations',
          items: [
            { title: 'Examination Time Tables', subtitle: 'Upcoming semester schedules & dates', href: '/examination#timetables' },
            { title: 'Hall Tickets & Admit Cards', subtitle: 'Download student exam admit cards', href: '/examination#halltickets' },
            { title: 'Exam Fee Notifications', subtitle: 'Fee circulars and last dates', href: '/notifications?category=Examination' },
            { title: 'Evaluation & Ordinances', subtitle: 'Grading scheme, CBCS & guidelines', href: '/examination#regulations' },
          ],
        },
      ],
      featured: {
        title: 'Live Examination Results',
        description: 'Access fast and authenticated semester results for all UG & PG semester examinations.',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
        href: '/examination',
        ctaText: 'Check Results',
      },
    },
  },
  {
    id: 'online-services',
    label: 'Online Services',
    labelKn: 'ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು',
    href: '/online-services',
    badge: 'Portals',
    megaMenu: {
      columns: [
        {
          title: 'Student Portals',
          items: [
            { title: 'UUCMS Portal Login', subtitle: 'Unified Univ College Management System', href: 'https://uucms.karnataka.gov.in', isExternal: true, badge: 'Official' },
            { title: 'SBI Collect Online Fee Payment', subtitle: 'Examination, tuition & miscellaneous fee', href: 'https://www.onlinesbi.sbi/sbicollect/icollecthome.htm', isExternal: true },
            { title: 'DigiLocker / NAD Certificates', subtitle: 'National Academic Depository verification', href: 'https://nad.digilocker.gov.in', isExternal: true },
            { title: 'Student Grievance Redressal', subtitle: 'Online support ticketing system', href: '/student-life#grievance' },
          ],
        },
        {
          title: 'University & Staff Services',
          items: [
            { title: 'Faculty & Employee Portal (HRMS)', subtitle: 'Government HRMS Karnataka login', href: 'https://hrms.karnataka.gov.in', isExternal: true },
            { title: 'Affiliated Colleges Portal', subtitle: 'Affiliation renewal & inspection portal', href: '/online-services#affiliation' },
            { title: 'e-Procurement Karnataka', subtitle: 'University tenders & procurement bidding', href: 'https://kppp.karnataka.gov.in', isExternal: true },
            { title: 'Library OPAC & e-Resources', subtitle: 'Online public access catalogue & journals', href: '/facilities#library' },
          ],
        },
      ],
      featured: {
        title: 'Single-Window Digital Campus',
        description: 'Direct access to government portals, online fee gateways, digital lockers, and student lifecycle services.',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
        href: '/online-services',
        ctaText: 'View All Portals',
      },
    },
  },
  {
    id: 'notifications',
    label: 'Information Corner',
    labelKn: 'ಮಾಹಿತಿ & ಅಧಿಸೂಚನೆಗಳು',
    href: '/notifications',
    megaMenu: {
      columns: [
        {
          title: 'Official Circulars',
          items: [
            { title: 'All Official Notifications', subtitle: 'Latest gazette, orders & announcements', href: '/notifications' },
            { title: 'Academic Circulars', subtitle: 'Syllabus changes, working days & holidays', href: '/notifications?category=Academic' },
            { title: 'Admission Circulars', subtitle: 'Counselling dates & seat allotment', href: '/notifications?category=Admissions' },
          ],
        },
        {
          title: 'Tenders & Careers',
          items: [
            { title: 'Tenders & Quotations', subtitle: 'Civil, electrical & procurement notices', href: '/notifications?category=Tender' },
            { title: 'Recruitment & Job Vacancies', subtitle: 'Faculty, guest faculty & staff recruitment', href: '/notifications?category=Recruitment' },
            { title: 'Events & Workshop Notices', subtitle: 'Conferences, symposia & seminars', href: '/notifications?category=Events' },
          ],
        },
      ],
    },
  },
  {
    id: 'contact',
    label: 'Contact',
    labelKn: 'ಸಂಪರ್ಕಿಸಿ',
    href: '/contact',
  },
];

export const quickUtilityLinks = [
  { label: 'UUCMS', href: 'https://uucms.karnataka.gov.in', isExternal: true },
  { label: 'Results Portal', href: '/examination#results', isExternal: false },
  { label: 'Online Fee Payment', href: '/online-services#fees', isExternal: false },
  { label: 'SSP Scholarships', href: 'https://ssp.postmatric.karnataka.gov.in', isExternal: true },
  { label: 'RTI', href: '/about#rti', isExternal: false },
  { label: 'K-State Portal', href: 'https://karnataka.gov.in', isExternal: true },
];
