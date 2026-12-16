import { Officer } from '../types';
import registrarImage from '../assets/administration/registrar.jpeg';
import shantalaRegistrarImage from '../assets/administration/shantala-kt-registrar.png';
import controllerImage from '../assets/administration/controller-examination.jpg';
import financeOfficerImage from '../assets/administration/finance-officer.jpg';
import registrarProfilePdf from '../assets/administration/registrar-profile.pdf?url';
import controllerProfilePdf from '../assets/administration/controller-examination-profile.pdf?url';

const OFFICIAL_SITE = 'https://bangaloreuniversity.karnataka.gov.in';

export const statutoryOfficers: Officer[] = [
  {
    id: 'chancellor',
    name: 'Shri. Tawarchand Gehlot',
    nameKn: 'ಶ್ರೀ ತಾವರ್‌ಚಂದ್ ಗೆಹ್ಲೋಟ್',
    designation: 'Chancellor',
    designationKn: 'ಕುಲಾಧಿಪತಿಗಳು',
    image: 'https://media.newindianexpress.com/TNIE%2Fimport%2F2023%2F7%2F30%2Foriginal%2FThaawarchand_Gehlot.jpg?rect=44%2C0%2C1156%2C650',
    imageAlt: 'Shri Tawarchand Gehlot, Governor of Karnataka',
    email: 'governor.rbblr-ka@gov.in',
    phone: '080-22254102, 080-22253555',
    officeAddress: 'Raj Bhavan, Bangalore, Karnataka',
    profileUrl: `${OFFICIAL_SITE}/51/chancellor/en`,
    biography: `Shri Tawarchand Gehlot was born on 18 May 1948 in Rupeta, in present-day Madhya Pradesh. He completed his Bachelor of Arts degree from Vikram University, Ujjain. His public career includes participation in the Madhya Pradesh Legislative Assembly election from Alot in 1980 and subsequent service in state and national public life.\n\nHe represented Shajapur in the Lok Sabha from 1996 to 2009 and later represented Madhya Pradesh in the Rajya Sabha from 2012 to 2021. He served as Union Minister for Social Justice and Empowerment from 2014 to 2021 and as Leader of the House in the Rajya Sabha from 2019 to 2021.\n\nOn 6 July 2021, he was appointed the 13th Governor of Karnataka and assumed office on 11 July 2021. As Governor of Karnataka, he served as Chancellor of Bangalore University.`,
    qualifications: 'Bachelor of Arts, Vikram University, Ujjain',
  },
  {
    id: 'pro-chancellor',
    name: 'Dr. M. C. Sudhakar',
    nameKn: 'ಡಾ. ಎಂ.ಸಿ. ಸುಧಾಕರ್',
    designation: 'Pro-Chancellor',
    designationKn: 'ಸಮಕುಲಾಧಿಪತಿಗಳು',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Dr.M_C_Sudhakar%2C_Minister_of_Higher_Education_%2CGoK.jpg',
    imageAlt: 'Dr. M. C. Sudhakar',
    email: 'karnatakadcm.hredn@gmail.com',
    phone: '080-22034647, 080-22258965',
    officeAddress: "Hon'ble Minister for Higher Education, Govt. of Karnataka, Vidhan Soudha, Bangalore",
    profileUrl: `${OFFICIAL_SITE}/54/prochancellorpage/en`,
    biography: 'Dr. Malapalli Chowdareddy Sudhakar is the Hon’ble Minister for Higher Education, Government of Karnataka and Pro-Chancellor of Bangalore University. He graduated in dentistry, completed his postgraduate studies in Prosthodontics, and served as an Assistant Professor and later Professor of Prosthodontics before entering public life. He has also served as President of the Karnataka Chapter of the Indian Dental Association.',
    qualifications: 'BDS, MDS (Prosthodontics)',
  },
  {
    id: 'vice-chancellor',
    name: 'Prof. Dr. C. Shivaraju',
    nameKn: 'ಪ್ರೊ. ಡಾ. ಸಿ. ಶಿವರಾಜು',
    designation: 'Vice-Chancellor',
    designationKn: 'ಕುಲಪತಿಗಳು',
    image: 'https://mmttcbub.ac.in/wp-content/uploads/2026/07/new-vc-e1785415040741-300x189.jpeg',
    imageAlt: 'Prof. Dr. C. Shivaraju, Vice-Chancellor of Bangalore University',
    email: '',
    phone: '',
    officeAddress: 'Office of the Vice-Chancellor, Jnanabharathi Campus, Bangalore-560056',
    profileUrl: `${OFFICIAL_SITE}/53/vice-chancellor/en`,
    biography: 'Prof. Dr. C. Shivaraju is the Vice-Chancellor of Bangalore University. He has served the University as a professor and as Registrar (Evaluation), and has been associated with the Department of Sanskrit. His academic and administrative experience is part of his current leadership of the University.',
    qualifications: 'Professor; academic and university administration experience',
  },
  {
    id: 'registrar',
    name: 'Shantala K. T.',
    designation: 'Registrar',
    image: shantalaRegistrarImage,
    imageAlt: 'Shantala K. T., Registrar of Bangalore University',
    email: 'bu2registrar@gmail.com',
    phone: '080-22961002',
    officeAddress: 'Office of the Registrar, Jnanabharathi Campus, Bengaluru – 560056',
    biography: 'Shantala K. T., K.A.S., assumed charge as Registrar (Administration) of Bangalore University on 31 July 2025, succeeding Shri Sheik Latheef. She entered the Karnataka Administrative Service on 15 April 2006. Her previous assignments include serving as Additional Deputy Commissioner and Additional District Magistrate, Hassan District, and as Joint Director (Administration), Bangalore Smart City Limited.',
    qualifications: 'Karnataka Administrative Service (K.A.S.); M.A.; PGD. Languages: Kannada, English and Hindi.',
  },
  {
    id: 'registrar-administration',
    name: 'Shantala K. T.',
    designation: 'Registrar (Administration)',
    image: shantalaRegistrarImage,
    imageAlt: 'Official portrait of Shantala K. T., Registrar (Administration), Bangalore University',
    email: 'bu2registrar@gmail.com',
    phone: '080-22961002',
    officeAddress: 'Office of the Registrar, Jnanabharathi Campus, Bengaluru – 560056',
    biography: 'Shantala K. T., K.A.S., assumed charge as Registrar (Administration) of Bangalore University on 31 July 2025, succeeding Shri Sheik Latheef. She entered the Karnataka Administrative Service on 15 April 2006. Her previous assignments include serving as Additional Deputy Commissioner and Additional District Magistrate, Hassan District, and as Joint Director (Administration), Bangalore Smart City Limited.',
    qualifications: 'Karnataka Administrative Service (K.A.S.); M.A.; PGD. Languages: Kannada, English and Hindi.',
  },
  {
    id: 'registrar-eval',
    name: 'Senior Prof. Dr. C. S. Karigar',
    designation: 'Controller of Examination',
    image: controllerImage,
    imageAlt: 'Senior Prof. Dr. C. S. Karigar, Controller of Examination, Bangalore University',
    email: 'registrarevaluation@bub.ernet.in',
    phone: '080-22961013 / 080-23214417 · Mobile: 9480617964',
    officeAddress: 'Pareeksha Bhavana, Jnanabharathi Campus, Bangalore-560056',
    profileUrl: controllerProfilePdf,
    profilePdf: controllerProfilePdf,
    biography: 'Senior Prof. Dr. C. S. Karigar is a distinguished academic in Biochemistry with extensive experience in teaching, research and university administration. He has served Bangalore University in several academic and administrative capacities, including Senior Professor, Chairman, Finance Officer, Special Officer for Examinations and Programme Director of UGC-MMTTC. His research interests include bioremediation, environmental stress physiology, plant molecular biology, secondary metabolism, bioinformatics and medicinal plants.',
    qualifications: 'Senior Professor, Biochemistry; teaching, research and university administration',
  },
  {
    id: 'finance-officer',
    name: 'Dr. Sunitha M',
    nameKn: 'ಡಾ. ಸುನಿತಾ ಎಂ',
    designation: 'Finance Officer',
    designationKn: 'ಹಣಕಾಸು ಅಧಿಕಾರಿಗಳು',
    image: financeOfficerImage,
    imageAlt: 'Dr. Sunitha M, Finance Officer of Bangalore University',
    email: 'fo@bub.ernet.in',
    phone: '080-22961004, 080-22961014',
    officeAddress: 'Office of the Finance Officer, Jnanabharathi Campus, Bangalore-560056',
    profileUrl: `${OFFICIAL_SITE}/58/finance-officer-/en`,
    biography: 'Dr. Sunitha M serves as the Finance Officer of Bangalore University. The Finance Officer’s office handles the University’s financial administration and related institutional financial functions.',
    qualifications: 'Finance Officer, Bangalore University',
  },
];



export interface SyndicateMember {
  id: number;
  name: string;
  address: string;
  phone?: string;
  email?: string;
}

// Syndicate member details transcribed from the Bangalore University document supplied for this project.
export const syndicateMembers: SyndicateMember[] = [
  {
    id: 1,
    name: 'Vice-Chancellor',
    address: 'Bangalore University, Jnanabharathi, Bengaluru-560 056.',
    phone: '080-23213172',
    email: 'vc@bub.ernet.in',
  },
  {
    id: 2,
    name: 'The Commissioner',
    address: 'Department of Collegiate Education, Government of Karnataka, Palace Road, Bengaluru-560 001.',
    phone: '080-2226332',
    email: 'dce.commissioner@gmail.com',
  },
  {
    id: 3,
    name: 'The Director',
    address: 'Department of Technical Education, Government of Karnataka, Palace Road, Bengaluru-560 009.',
    phone: '080-22200291 / 2226618',
    email: 'director.dte@karnataka.gov.in',
  },
  {
    id: 4,
    name: 'Dr. K. Nirmala',
    address: 'Professor, Department of Commerce and Dean, Faculty of Commerce, Bangalore University, Bengaluru.',
    phone: '9845415304',
    email: 'knirmalareddy@gmail.com',
  },
  {
    id: 5,
    name: 'Dr. Jaikrishna',
    address: 'Member of Syndicate, # 293 Jai Nilaya, 19th Main, 6th Block, Koramangala, Bengaluru-560 034.',
    phone: '9845023661',
    email: 'dentaldiagnosticcentre@gmail.com',
  },
  {
    id: 6,
    name: 'Sri Ravindra Pai',
    address: '# 25, “Madhuvana” Bellary Road, Bengaluru-560 092.',
    phone: '9972042141',
    email: 'ravindrapaibjp@gmail.com',
  },
  {
    id: 7,
    name: 'Dr. Jayashree Hegde',
    address: 'Flat No. 402, Balaji Greens Apartment, S.T Bed Layout, Koramangala, 4th Block, Bengaluru-560 047.',
    phone: '9845027120',
    email: 'drjhegde@hotmail.com',
  },
  {
    id: 8,
    name: 'Sri, M. Mahadeva Naik',
    address: 'S/o Late Madya Naika, No. 28, R.K Shelter, 7th Main Road, Doddakallasandra, Bengaluru-560 062.',
    phone: '9741210619',
    email: 'mahadevnaik.m2014@gmail.com',
  },
  {
    id: 9,
    name: 'Dr. K. Sharifa',
    address: '“Sufhi Manzil”, No-4, 4th Cross, Rahamath Nagar, R.T Nagar (Post), Bengaluru-560 032.',
    phone: '9964489616',
    email: 'k.sharifa.b@gmail.com',
  },
  {
    id: 10,
    name: 'Sri B.D. Gangaraju',
    address: 'No. 60, Government School Road, Bettahalli, Kadabagere Post, Dasanapura Hobli, Bengaluru North Tq-562 130, Bengaluru City.',
    phone: '9880806617',
    email: 'bdgangaraju113@gmail.com',
  },
  {
    id: 11,
    name: 'Sri Dandikere Nagaraj',
    address: 'S/o Late Subbanna, House No-118, Dandikere Village, Varuna Hobli, Mysuru Tq & Dist-570 010.',
    phone: '9980737780',
    email: 'dandikere@gmail.com',
  },
  {
    id: 12,
    name: 'Sri Jayander Singh',
    address: 'S/o Ajay Shahi, Flat No. A 3, 2nd Floor, Western Manor Apartment, 2nd Cross, Athmananda Colony, Sulthan Palya, R.T Nagar Post, Bengaluru-560 032.',
    phone: '9900009611',
    email: 'Jayandersingh1@gmail.com',
  },
  {
    id: 13,
    name: 'Prof. C. Nagabhushana',
    address: 'Professor, Centre for Kannada Studies, Bangalore University, Bengaluru-560 056.',
    phone: '9448007630',
    email: 'nagabhushana.c@gmail.com',
  },
  {
    id: 14,
    name: 'Director',
    address: 'Department of Medical Education, Government of Karnataka, First Floor, Fort, K.R Road, Bengaluru-560 002.',
    phone: '080-22870060',
    email: 'dmekarnataka@yahoo.com',
  },
  {
    id: 15,
    name: 'Commissioner',
    address: 'Directorate of Public Instruction, Nrupathunga Road, Bengaluru-560 001.',
    phone: '080-22214350',
    email: 'ps2cpi@gmail.com',
  },
  {
    id: 16,
    name: 'Director',
    address: 'Pre-University Education, Government of Karnataka, Malleswaram 18th Cross, Bengaluru-560 003.',
    phone: '080-23562033 / 2356194',
    email: 'commissionerpue@gmail.com',
  },
  {
    id: 17,
    name: 'Registrar (Evaluation)',
    address: 'Bangalore University, Examination Branch, Gandhi Bhavan Road, “Jnanabharathi”, Bengaluru-560 056.',
    phone: '080-22961003',
    email: 'registrarevaluation@bub.ernet.in',
  },
  {
    id: 18,
    name: 'Registrar',
    address: 'Bangalore University, Jnanabharathi, Bengaluru-560 056.',
    phone: '080-23213023',
    email: 'bu2registrar@gmail.com',
  },
  {
    id: 19,
    name: 'Under Secretary',
    address: 'Higher Education (University), Government of Karnataka, M.S Building, Bengaluru-560 001.',
    phone: '080-22252437',
    email: 'dsuniversities@gmail.com',
  },
  {
    id: 20,
    name: 'Governor Secretary',
    address: 'Raj Bhavan, Bengaluru-560 001.',
    phone: '080-22254101 / 22254102',
    email: 'rajbhavankrsecy@gmail.com',
  },
];


// Retained historical Registrar profile data; it is not presented as the current office holder.
export const formerStatutoryOfficers: Officer[] = [
  {
    id: 'former-registrar-sheik-latheef',
    name: 'Shri Sheik Latheef, K.A.S.',
    designation: 'Former Registrar',
    image: registrarImage,
    imageAlt: 'Shri Sheik Latheef, former Registrar of Bangalore University',
    email: 'bu2registrar@gmail.com',
    phone: '080-23213023 / 22961012',
    officeAddress: 'Office of the Registrar, Jnanabharathi Campus, Bangalore-560056',
    profileUrl: registrarProfilePdf,
    profilePdf: registrarProfilePdf,
    biography: 'Shri Sheik Latheef, K.A.S., served as Registrar of Bangalore University from 18 July 2023. He is a senior Karnataka Administrative Service officer with a background in Commerce, Business Administration, Company Secretaryship, public finance and administration. He is a Fellow Member of the Institute of Company Secretaries of India (FCS). His administrative experience includes senior responsibilities with the Bangalore Development Authority, Karnataka State Tourism Development Corporation, BMTC, Karnataka State Pollution Control Board and other Government organisations.',
    qualifications: 'Karnataka Administrative Service (K.A.S.); Fellow Member, Institute of Company Secretaries of India (FCS)',
  },
];

export const deansOfFaculties = [
  { faculty: 'Commerce', deanName: 'Dr. Nirmala.K', dept: 'Professor, Department of Commerce, Bangalore University, Bengaluru', phone: '9845415304', professorAppointment: '26.03.2022 (CAS)', deanAppointment: '18.02.2025', upTo: '17.02.2027', superannuation: '31.11.2029' },
  { faculty: 'Science', deanName: 'Dr. N. Nagaiah', dept: 'Professor, Department of Physics, Bangalore University, Bengaluru', phone: '9449976890', professorAppointment: '13.05.2010 (CAS)', deanAppointment: '11.08.2025', upTo: '10.08.2027', superannuation: '30.11.2028' },
  { faculty: 'Law', deanName: 'Dr. Sathish Gowda.N', dept: 'Professor, University Law College, Bangalore University, Bengaluru', phone: '9916007211', professorAppointment: '28.03.2023 (CAS)', deanAppointment: '15.12.2025', upTo: '14.12.2027', superannuation: '31.01.2044' },
  { faculty: 'Education', deanName: 'Dr M.C. Yarri Swamy', dept: 'Professor, Department of Education, Bangalore University, Bengaluru – 560 056', phone: '9448508513', professorAppointment: '17.04.2025', deanAppointment: '23.01.2026', upTo: '22.01.2028', superannuation: '30.06.2033' },
  { faculty: 'Arts', deanName: 'Dr. Nagesha.V', dept: 'Professor, Department of Performing Arts, Bangalore University, Bengaluru - 560 056', phone: '9743598335', professorAppointment: '24.12.2009 (Dir)', deanAppointment: '01.08.2026', upTo: '31.05.2027', superannuation: '31.05.2027' },
  { faculty: 'Engineering', deanName: 'Dr. C.K Umesh', dept: 'Professor, Department of Mechanical Engineering, Bengaluru-560 001', phone: '9449024145', professorAppointment: '01.09.2009 (CAS)', deanAppointment: '17.08.2026', upTo: '31.12.2026', superannuation: '31.12.2026' },
];
