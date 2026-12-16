import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Download, Eye } from 'lucide-react';
import senatePdf from '../assets/authorities/senate-members-2026.pdf?url';
import { cmsKeys, useCmsRows, type CommitteeCmsRow } from '../data/simpleCms';

export const senateDefaults: CommitteeCmsRow[] = [
 {id:'sen-1',name:'The Vice-Chancellor',designation:'Bangalore University',details:'Jnanabharathi, Bengaluru – 560056 · vc@bub.ernet.in'},
 {id:'sen-2',name:'The Commissioner of Collegiate Education in Karnataka',designation:'Government of Karnataka',details:'Technical Education Building, Palace Road, Bengaluru – 560001'},
 {id:'sen-3',name:'The Director of Technical Education in Karnataka',designation:'Government of Karnataka',details:'Palace Road, Bengaluru – 560001'},
 {id:'sen-4',name:'Sri H. A. Iqbal Hussain',designation:'Member of Legislative Assembly',details:'Jayanagar, Bengaluru · Ph: 9845255672 · ishaiqbalhussain@gmail.com'},
 {id:'sen-5',name:'Sri N. Srinivasaiah',designation:'Member of Legislative Assembly',details:'Bengaluru Rural · 05.10.2023 – · Ph: 9945144669 · mla.nsrinivasa181@gmail.com'},
 {id:'sen-6',name:'Sri Priyakrishna',designation:'Member of Legislative Assembly',details:'Govindarajanagar Constituency, Bengaluru · info@priyakrishna.com'},
 {id:'sen-7',name:'Sri T. A. Sharavana',designation:'Member of Legislative Council',details:'Bengaluru – 560070 · 19.09.2024 – 14.06.2028 · Ph: 7353534393 / 9844006560 · sai.sharavana@gmail.com'},
 {id:'sen-8',name:'Sri Ramoji Gowda',designation:'Member of Legislative Council',details:'Bengaluru South · 19.09.2024 – 21.06.2030 · Ph: 9663452466'},
 {id:'sen-9',name:'Dr. T. T. Anusuya',designation:'Principal',details:'Sri Sharada First Grade College, Bengaluru – 560026 · 07.01.2025 – 06.01.2027 · Ph: 9535227607 · hombanu9@gmail.com'},
 {id:'sen-10',name:'Smt. Kavitha M.',designation:'Principal',details:'Arunodaya College, Bengaluru – 560056 · 07.01.2025 – 06.01.2027 · Ph: 9902800492 · kavithaarunodaya@gmail.com'},
 {id:'sen-11',name:'Dr. Manjoor Ali Khan',designation:'Principal',details:'Oxbridge Business School, Bengaluru – 560091 · 07.01.2025 – 06.01.2027 · Ph: 9448991452 · principal.obs@gmail.com'},
 {id:'sen-12',name:'Smt. Yashodha Harikumar',designation:'Principal',details:'Sri Krishna Degree College, Bengaluru – 560083 · 07.01.2025 – 06.01.2027 · Ph: 9686100633 · yashodha.harikumar@gmail.com'},
 {id:'sen-13',name:'Sri Gopal H. R.',designation:'Principal',details:'Hoysala Degree College, Nelamangala – 562123 · 07.01.2025 – 06.01.2027 · Ph: 9844365533 · principal.hoysaladegreecollge@gmail.com'},
 {id:'sen-14',name:'Smt. Pallavi N. S.',designation:'Senate Member',details:'Bengaluru – 560010 · 27.09.2025 – 26.09.2028 · Ph: 8095625949 · pallaviprabhu1990@gmail.com'},
 {id:'sen-15',name:'Sri M. H. Rahman Parvez',designation:'Senate Member',details:'Bengaluru – 560032 · 27.09.2025 – 26.09.2028 · Ph: 9886760271 · mhrparveez@gmail.com'},
 {id:'sen-16',name:'Dr. B. Mariyappa',designation:'Senate Member',details:'Bengaluru – 560070 · 04.10.2025 – 03.10.2028 · Ph: 9242872985 · mariyappa_b@yahoo.com'},
 {id:'sen-17',name:'Dr. S. Nagarathnamma',designation:'Professor, Department of History',details:'Bangalore University, Bengaluru – 560056 · 19.10.2024 – 18.10.2026 · Ph: 9448561441 · snagarathnammabub@gmail.com'},
 {id:'sen-18',name:'Dr. C. Shivaraju',designation:'Professor, Department of Sanskrit',details:'Bangalore University, Bengaluru – 560056 · 14.11.2024 – 13.11.2026 · Ph: 9448575709 · shivaraju@bub.ernet.in'},
 {id:'sen-19',name:'Dr. N. Nagaiah',designation:'Professor, Department of Physics',details:'Bangalore University, Bengaluru – 560056 · 18.08.2025 – 17.08.2027 · Ph: 9449976890 · nagaiahn@rediffmail.com'},
 {id:'sen-20',name:'Dr. Chandrakanth S. Karigar',designation:'Senior Professor, Department of Biochemistry',details:'Bangalore University, Bengaluru – 560056 · 03.09.2025 – 30.09.2026 · Ph: 9480617964 · karigar@bub.ernet.in'},
 {id:'sen-21',name:'Dr. L. Rajanna',designation:'Professor',details:'Bangalore University, Bengaluru – 560056 · 24.02.2026 – 23.02.2028 · lrajannabot@gmail.com'},
 {id:'sen-22',name:'Dr. V. Nagesha',designation:'Professor and Dean, Faculty of Arts',details:'Bangalore University, Bengaluru – 560056 · 01.08.2026 – 31.05.2027 · Ph: 9743598335 · nagkote1947@yahoo.co.in'},
 {id:'sen-23',name:'Dr. Nirmala K.',designation:'Professor and Dean, Faculty of Commerce',details:'Department of Commerce, Bangalore University · 18.02.2025 – 17.02.2027 · Ph: 9845415304 · nirmalakreddy@rediffmail.com'},
 {id:'sen-24',name:'Dr. U. N. Kempaiah',designation:'Professor and Dean, Faculty of Engineering (Special Invitee)',details:'Mechanical Engineering, UVCE, K. R. Circle, Bengaluru – 01 · Ph: 9448713836 · unkempaiah@bub.ernet.in'},
 {id:'sen-25',name:'Dr. N. Nagaiah',designation:'Professor and Dean, Faculty of Science',details:'Department of Physics, Bangalore University · 08.08.2025 – 10.08.2027 · Ph: 9449976890 · nagaiahn@rediffmail.com'},
 {id:'sen-26',name:'Dr. Sathish Gowda N.',designation:'Professor and Dean, Faculty of Law',details:'University Law College, Bangalore University · 15.12.2025 – 14.12.2027 · Ph: 9916007211'},
 {id:'sen-27',name:'Dr. M. C. Yerri Swamy',designation:'Professor and Dean, Faculty of Education',details:'Bangalore University, Bengaluru – 560056 · 23.01.2026 – 22.01.2028 · Ph: 9591501886 · mcyswamy@gmail.com'},
 {id:'sen-28',name:'Smt. H. L. Pushpa',designation:'Principal',details:'Bengaluru – 560061 · 27.09.2025 – 26.09.2028 · Ph: 9480051222 · hlpushpa62@gmail.com'},
 {id:'sen-29',name:'Dr. Krishna K. H.',designation:'Senate Member',details:'Bengaluru – 560091 · 27.09.2025 – 26.09.2028 · Ph: 9035033466 · Krishnakh2007@gmail.com'},
 {id:'sen-30',name:'Dr. M. S. Khazi',designation:'Senate Member',details:'Bengaluru – 560075 · 27.09.2025 – 26.09.2028 · Ph: 7975646073 · sakazi@rediffmail.com'},
 {id:'sen-31',name:'Dr. K. V. Nataraj',designation:'Senate Member',details:'Tumakuru District – 572132 · 27.09.2025 – 26.09.2028 · Ph: 9844153438 · natarajkalkere@gmail.com'},
 {id:'sen-32',name:'Dr. B. V. Basavaraju',designation:'Senate Member',details:'Mandya District – 571432 · 27.09.2025 – 26.09.2028 · Ph: 9844725151'},
 {id:'sen-33',name:'Dr. Sujatha Shivamurthy',designation:'Senate Member',details:'Bengaluru – 560019 · 27.09.2025 – 26.09.2028 · Ph: 6362169787 · Sujathashiva123@gmail.com'},
 {id:'sen-34',name:'The Librarian',designation:'Bangalore University',details:'Jnanabharathi, Bengaluru – 560056 · Ph: 9972218834 · librarian@bub.ernet.in · kgjrnail@rediffmail.com'},
 {id:'sen-35',name:'The Director of Students Welfare',designation:'Bangalore University',details:'Bengaluru – 560056 · Ph: 9945118921 · dswbub@gmail.com'},
 {id:'sen-36',name:'The Director, Planning, Monitoring & Evaluation Board',designation:'Bangalore University',details:'Bengaluru – 560056'},
 {id:'sen-37',name:'The Director of College Development Council',designation:'Bangalore University',details:'Bengaluru – 560056'},
 {id:'sen-38',name:'The Director of Physical Education',designation:'Bangalore University',details:'Bengaluru – 560056 · physicaleducation@bub.ernet.in'},
 {id:'sen-39',name:'The Registrar (Evaluation)',designation:'Bangalore University',details:'Bengaluru – 560056 · Ph: 9480617961 · registrarevaluation@bub.ernet.in'},
 {id:'sen-40',name:'The Finance Officer',designation:'Bangalore University',details:'Bengaluru – 560056 · Ph: 22961014 · fo@bub.ernet.in'},
 {id:'sen-41',name:'The Registrar',designation:'Bangalore University',details:'Bengaluru – 560056 · Ph: 08022961012 · bu2registrar@gmail.com'}
];

export const StandingCommitteePage:React.FC<{onNavigate:(p:string)=>void}>=({onNavigate})=>{
 const rows=useCmsRows(cmsKeys.STANDING_COMMITTEE,senateDefaults);
 return <div className="institutional-page min-h-screen bg-slate-50"><Breadcrumb items={[{label:'Authorities',href:'/official/authorities'},{label:'Standing Committee'}]} onNavigate={onNavigate}/><main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"><header className="bg-white border border-slate-200 p-6 sm:p-8 mb-7"><p className="text-xs font-bold uppercase tracking-widest text-amber-700">Authority</p><h1 className="text-3xl sm:text-4xl font-display font-bold text-blue-950 mt-2">Standing Committee</h1><p className="mt-3 text-slate-600">Standing Committee Members — 01.08.2026</p><div className="flex flex-wrap gap-3 mt-5"><a href={senatePdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-blue-950 text-white px-4 py-2.5 font-bold"><Eye className="w-4 h-4"/>View Original PDF</a><a href={senatePdf} download className="inline-flex items-center gap-2 border border-blue-950 text-blue-950 px-4 py-2.5 font-bold"><Download className="w-4 h-4"/>Download PDF</a></div></header><section className="bg-white border border-slate-200 overflow-hidden"><div className="p-5 border-b"><h2 className="text-xl font-bold text-blue-950">Standing Committee Members</h2></div><div className="hidden md:grid grid-cols-[70px_1fr_1fr_1.6fr] bg-blue-950 text-white text-sm font-bold"><div className="p-4">Sl. No.</div><div className="p-4">Member / Office</div><div className="p-4">Designation</div><div className="p-4">Address / Tenure / Contact</div></div>{rows.map((r,i)=><div key={r.id} className="grid md:grid-cols-[70px_1fr_1fr_1.6fr] border-t text-sm"><div className="p-4 font-bold">{i+1}</div><div className="p-4 font-semibold">{r.name}</div><div className="p-4">{r.designation||'—'}</div><div className="p-4 text-slate-600 break-words">{r.details||'—'}</div></div>)}</section></main></div>
}
