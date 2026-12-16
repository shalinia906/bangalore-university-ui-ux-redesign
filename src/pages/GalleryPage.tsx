import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { officialHomeImages } from '../components/HomeCampusSlider';
import note from '../assets/images/cyber-knowledge-academy-note.jpg';
import group from '../assets/images/cyber-knowledge-academy-group.jpg';
import meeting from '../assets/images/cyber-knowledge-academy-meeting.jpg';
interface Props{onNavigate:(p:string)=>void}
const albumPhotos=[note,group,meeting];
export const GalleryPage:React.FC<Props>=({onNavigate})=>{
 const all=[...officialHomeImages.map((x,i)=>({src:x.src,alt:x.alt,label:`Gallery photograph ${i+1}`})),...albumPhotos.map((src,i)=>({src,alt:'Bangalore University Cyber Knowledge Academy collaboration',label:`Cyber Knowledge Academy photograph ${i+1}`}))];
 const unique=all.filter((x,i,a)=>a.findIndex(y=>y.src===x.src)===i);
 return <div className="min-h-screen bg-slate-50"><Breadcrumb items={[{label:'Picture Gallery'}]} onNavigate={onNavigate}/><main className="max-w-7xl mx-auto px-4 py-10"><h1 className="text-3xl font-bold text-blue-950 text-center">Picture Gallery</h1><p className="mt-3 text-center text-slate-600">All photographs currently available in the Bangalore University redesign project.</p><div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">{unique.map((p,i)=><figure key={p.src} className="overflow-hidden rounded-xl border bg-white shadow-sm"><img src={p.src} alt={p.alt} className="w-full aspect-[4/3] object-cover"/><figcaption className="p-3 text-sm font-semibold text-slate-700">{p.label}</figcaption></figure>)}</div><button onClick={()=>onNavigate('/gallery/cyber-knowledge-academy-oman')} className="mt-10 rounded-lg bg-blue-950 px-5 py-3 text-white font-bold">Open Cyber Knowledge Academy, Oman event album</button></main></div>
};
