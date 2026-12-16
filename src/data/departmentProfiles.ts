import csImage from '../assets/departments/computer-science-applications.jpg';
import chemistryImage from '../assets/departments/chemistry.jpg';
import biochemistryImage from '../assets/departments/biochemistry.jpg';
import physicsImage from '../assets/departments/physics.jpg';
import chem1 from '../assets/departments/profiles/chem1.pdf?url';
import chem2 from '../assets/departments/profiles/chem2.pdf?url';
import chem3 from '../assets/departments/profiles/chem3.pdf?url';
import chem4 from '../assets/departments/profiles/chem4.pdf?url';
import chem5 from '../assets/departments/profiles/chem5.pdf?url';
import chem6 from '../assets/departments/profiles/chem6.pdf?url';
import cs1 from '../assets/departments/profiles/cs1.pdf?url';

export const departmentProfiles: Record<string, any> = {
  'dept-geology': {
    image: '/assets/departments/geology-department.webp',
    imageAlt: 'Department of Geology, Bangalore University',
  },

  'dept-cs': {
    image: csImage,
    imageAlt: 'Department of Computer Science and Applications building, Bangalore University',
    aboutSections: [
      { title: 'Vision', text: 'To strive for excellence in education for the realization of a vibrant and inclusive society through knowledge creation and dissemination.' },
      { title: 'Mission', items: ['Impart quality education and promote scientific temper.','Blend theoretical knowledge with practical skills.','Pursue academic excellence through quality teaching, research and publishing.','Provide access to all sections of the society to pursue higher education.','Inculcate right values in students.','Promote leadership qualities among students.','Produce socially sensitive citizens.','Hasten the process of creating a knowledge society.'] },
      { title: 'Objectives', items: ['Bridging the gap between the academia and industry by incorporating the latest technologies of the industry in the syllabus.','Using information technology in new and meaningful ways.'] },
    ],
    faculty: [
      ['Dr. Muralidhara B L','MCA, Ph.D','Senior Professor','Parallel Computation, Bio informatics'],
      ['Dr. Hanumanthappa M','MCA, Ph.D','Senior Professor','Data Mining, Numerical Algorithms, Network Security, Information Retrieval',undefined,'/assets/faculty/hanumanthappa-m.jpg'],
      ['Dr. Somashekara M.T','M.Sc., Ph.D','Professor','Image Processing, Pattern Recognition and Bioinformatics',cs1,'/assets/faculty/somashekara-mt.jpg'],
    ],
    seminars: "Our Faculty's interests span diverse areas in both research and practices. Specialties include: Data Mining, Information Retrieval, Natural Language processing, Security, e-Governance, Algorithms, Bioinformatics, Cloud and Services Computing, High-Performance Computing, Parallel/Distributed Processing, Programming Languages, Software and Language Engineering. The department is having good number of publications in reputed journals, like IEEE, Springer, InderScience etc. The faculty are also completed various projects funded by UGC and other funding agencies. The department is having good number of publications with h-index, scopus indexed and good number of citations.",
  },
  'dept-biochem': {
    image: biochemistryImage,
    imageAlt: 'Department of Biochemistry, Bangalore University',
    chairTenure: '13.08.2024 for a period of two years',
    faculty: [
      ['Dr. C.S. Karigar','M.Sc. Ph.D.','Senior Professor','Bioremediation, Plant Molecular Biology, Metabolic Engineering'],
      ['Dr. H Manjunatha','M.Sc. Ph.D.','Professor','Pharmacology and inflammation'],
    ],
  },
  'dept-physics': {
    image: physicsImage,
    imageAlt: 'Department of Physics, Bangalore University',
    chairTenure: '10.02.2025 to 09.02.2027',
    faculty: [
      ['Dr. N. Nagaiah','M.Sc., Ph.D.','Professor','Nuclear & Radiation physics'],
      ['Dr. Vijayakumar H. Doddamani','M.Sc., M.Phil, Ph.D.','Professor','Astrophysics & Astronomy'],
      ['Dr. A.R. Ushadevi','M.Sc., Ph.D.','Professor','Quantum Information'],
      ['Dr. B. Eraiah','M.Sc., M.Phil, PhD','Professor','Advanced Materials'],
      ['Dr. Kamsali Nagaraja','M.Sc., PhD','Professor','Atmospheric Science'],
      ['Dr. Renuka C. G.','M.Sc., PhD','Professor','Spectroscopy'],
      ['Dr. Basavaraj Angadi','M.Sc., M.Phil, PhD','Professor','Advanced Materials'],
      ['Dr. Sarbari Bhattacharya','M.Sc., PhD','Associate Professor','Soft & Living Matter'],
      ['Smt Susheela Lenkannanavar','M.Sc.','Assistant Professor',''],
    ],
    aboutSections: [{ title: 'Thrust Areas', items: ['Advanced Materials','Astrophysics and Astronomy','Atmospheric Physics and Space Science','Nuclear and Radiation physics','Physics Education Research','Quantum Information','Soft and Living Matter','Solid State Spectroscopy'] }],
  },
  'dept-chemistry': {
    image: chemistryImage,
    imageAlt: 'Department of Chemistry, Bangalore University',
    chairTenure: '11.05.2024 to 11.04.2026',
    faculty: [
      ['Dr. G. Krishnamurthy','M.Sc, M.Phil., Ph.D','Professor','Physical chemistry',chem1,'/assets/faculty/from-profile-pdf/krishnamurthy-g.jpg'],
      ['Dr. Shivaraj Y','M.Sc, Ph.D','Professor','Inorganic chemistry',chem2,'/assets/faculty/from-profile-pdf/shivaraj-y.jpg'],
      ['Dr. Ganga Periyasamy','M.Sc, Ph.D','UGC-Assistant Professor','Physical chemistry',chem3],
      ['Dr. Shanker G','M.Sc, Ph.D','UGC-Assistant Professor','Organic Chemistry',chem4,'/assets/faculty/from-profile-pdf/shanker-g.jpg'],
      ['Dr. Bishwajit Paul','M.Sc, Ph.D','UGC-Assistant Professor','Organic Chemistry',chem5],
      ['Dr. Sowbhagya','M.Sc, Ph.D','Assistant Professor','',chem6],
    ],
  }
};
