import { universityDepartments, universityPrograms } from './academics';
import { getCustomDepartments } from './customDepartments';

export type ProgrammeDirectoryRow={id:string;degree:string;subject:string;departmentId:string;department:string;duration:string;syllabusUrl?:string;sourceName:string};
const map:Record<string,string>={ 'msc-cs':'dept-cs','mca':'dept-cs','mcom':'dept-commerce','mba':'dept-mgmt','ballb':'dept-law' };
const short=(n:string)=>n.includes('M.Sc')?'M.Sc':n.includes('Computer Applications')?'MCA':n.includes('Business Administration')?'MBA':n.includes('Commerce')?'M.Com':n.includes('LL.B')?'B.A. LL.B. (Hons.)':n;
const subject=(n:string)=>n.includes('Computer Science')?'Computer Science':n.includes('Computer Applications')?'Computer Applications':n.includes('Business Administration')?'Business Administration':n.includes('Commerce')?'Commerce':n.includes('LL.B')?'Law':n;
export const getProgrammeDirectory=():ProgrammeDirectoryRow[]=>{
 const known=universityPrograms.filter(p=>map[p.id]).map(p=>{const d=universityDepartments.find(x=>x.id===map[p.id])!;return{id:p.id,degree:short(p.name),subject:subject(p.name),departmentId:d.id,department:d.name,duration:p.duration,syllabusUrl:p.syllabusPdfUrl,sourceName:p.name}});
 const knownNames=new Set(known.map(x=>x.sourceName.toLowerCase()));
 const extras:ProgrammeDirectoryRow[]=[];
 universityDepartments.forEach(d=>d.programsOffered.forEach((name,i)=>{if(knownNames.has(name.toLowerCase())||known.some(k=>k.departmentId===d.id&&(name.toLowerCase().includes(k.degree.toLowerCase())||k.sourceName.toLowerCase().includes(name.toLowerCase()))))return;extras.push({id:`${d.id}-program-${i}`,degree:name,subject:d.faculty,departmentId:d.id,department:d.name,duration:'Duration not specified',sourceName:name});}));
 const custom=getCustomDepartments().map(d=>({id:d.id,degree:d.degree,subject:d.subject||d.degree,departmentId:d.id,department:d.name,duration:d.duration,syllabusUrl:d.syllabusUrl,sourceName:d.degree}));
 return [...known,...extras,...custom];
};
export const getDepartmentProgrammes=(departmentId:string)=>getProgrammeDirectory().filter(p=>p.departmentId===departmentId);
