import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

interface Props { onNavigate: (path: string) => void; }

type Row = [string, string, string, string];

const administration: Row[] = [
  ['1','Academic – I','Admissions and Approval for Under Graduate Courses','080-22961037'],
  ['2','Academic – II','Regulations, Syllabus & Scheme of Examination of all the courses','080-22961038'],
  ['3','Academic – III','Affiliation to the Colleges','080-22961039'],
  ['4','Academic – IV','Admissions & Approval for Post Graduate, PG Diploma & Certificate Courses','080-22961040'],
  ['5','Assistant Registrar','Academic – IV','080-22961040'],
  ['6','Deputy Registrar','Academic – I, Academic – II & Academic – IV','080-22961036'],
  ['7','P.S. To Registrar(Admin)','Personal Section of Registrar (Administration)','080-22961012'],
  ['8','Registrar(Admin)','Appellate authority to above mentioned Administration related issues','080-22961002'],
];

const examination: Row[] = [
  ['1','Enquiry Section','Student’s Examination related Grievance receiving Section','080-22961013'],
  ['2','EX-I','BOE, BOS & Custodian Appointment','080-22961208'],
  ['3','B.Ed. & Marks Card Issue','Issues related to B.Ed. Course & Issue of Marks Cards of all courses','080-22961217'],
  ['4','EX-II','Ph.D related queries','080-22961242'],
  ['5','EX-IV ‘A’','L.L.B Section','080-22961212'],
  ['6','EX-IV ‘B1’','B.A, B.Sc. & BCA Marks Card Section','080-22961213'],
  ['7','EX-V ‘A’','B.A, B.Sc., B.Com & BBA Preparatory Section','080-22961219'],
  ['8','EX-VI ‘A’','B.Com. BBA, Engineering & Medical Marks Card Section','080-22961216'],
  ['9','EX-VII','PG Preparatory Section – Issue of Degree Certificate, PDC, Migration','080-22961214'],
  ['10','EX-VIII','Revaluation Section','080-22961211'],
  ['11','EX-VI ‘B’','PG Marks Card Section','080-22961290'],
  ['12','EX-VI ‘B’','Correspondence Course related issues','080-22961209'],
  ['13','EX-III','Examination Tenders related issues','080-22961210'],
  ['14','Fee Collection & OMR Section','Examination Fee & OMR related issues','080-22961220'],
  ['15','Deputy Registrar','Ex-I, Ex-II & EX-III','080-22961888'],
  ['16','Deputy Registrar','All Courses Marks Cards & Preparatory Sections','080-22961208'],
  ['17','Assistant Registrar','EX-VI’B’ & Malpractice Cell','080-22961213'],
  ['18','P.S to Registrar(Evaluation)','Personal Section of Registrar(Eva)','080-22961207'],
  ['19','Registrar(Evaluation)','Appellate authority to Examination Related issues','080-22961003'],
];

const ContactTable: React.FC<{title:string; rows:Row[]}> = ({title, rows}) => (
  <section className="enquiry-section">
    <h2>{title}</h2>
    <div className="enquiry-table-wrap">
      <table className="enquiry-table">
        <thead><tr><th>Sl. No.</th><th>Department / Section</th><th>Purpose</th><th>Contact Number</th></tr></thead>
        <tbody>{rows.map((r)=><tr key={`${title}-${r[0]}`}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td><a href={`tel:${r[3].replace(/-/g,'')}`}>{r[3]}</a></td></tr>)}</tbody>
      </table>
    </div>
  </section>
);

export const EnquiryNumbersPage: React.FC<Props> = ({onNavigate}) => (
  <div className="institutional-page enquiry-numbers-page min-h-screen">
    <Breadcrumb items={[{label:'Bangalore University',href:'/'},{label:'Enquiry Numbers'}]} onNavigate={onNavigate}/>
    <main className="enquiry-main">
      <h1>Enquiry Numbers</h1>
      <p className="enquiry-intro">Official Bangalore University administration and examination enquiry contacts.</p>
      <ContactTable title="Contact Details of Administration Sections" rows={administration}/>
      <ContactTable title="Contact Details of Examination Sections" rows={examination}/>
    </main>
  </div>
);
