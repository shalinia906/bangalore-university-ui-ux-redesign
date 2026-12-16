import React, { useMemo, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ExternalLink, Map, MapPin, Search } from 'lucide-react';

type Place={name:string;category:string;query:string;note?:string};
const places:Place[]=[
 {name:'Jnana Bharathi Campus',category:'Campus',query:'Bangalore University Jnana Bharathi Campus Bengaluru'},
 {name:'Administrative Block',category:'Administration',query:'Bangalore University Administrative Block Jnana Bharathi Bengaluru'},
 {name:'Pareeksha Bhavana',category:'Administration',query:'Pareeksha Bhavana Bangalore University Bengaluru'},
 {name:'Dr. Babasaheb Ambedkar Central Library',category:'Library',query:'Dr Babasaheb Ambedkar Central Library Bangalore University Bengaluru'},
 {name:'Department of Commerce',category:'Departments',query:'Department of Commerce Bangalore University Jnana Bharathi Bengaluru'},
 {name:'Centre for Kannada Studies',category:'Departments',query:'Department Of Kannada Study Centre Bangalore University Bengaluru'},
 {name:'Canara Bank School of Management Studies',category:'Departments',query:'Canara Bank School of Management Studies Bangalore University Bengaluru'},
 {name:'University Law College',category:'Departments',query:'University Law College Bangalore University Jnana Bharathi Bengaluru'},
 {name:'College of Physical Education',category:'Sports & Grounds',query:'College of Physical Education Bangalore University Jnana Bharathi Bengaluru'},
];
const enc=(s:string)=>encodeURIComponent(s);
export const CampusMapPage:React.FC<{onNavigate:(path:string)=>void}>=({onNavigate})=>{
 const [tab,setTab]=useState<'google'|'university'>('google'); const [search,setSearch]=useState(''); const [category,setCategory]=useState('All'); const [selected,setSelected]=useState(places[0]);
 const categories=['All',...Array.from(new Set(places.map(x=>x.category)))];
 const filtered=useMemo(()=>places.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(search.toLowerCase())),[search,category]);
 const googleEmbed=`https://www.google.com/maps?q=${enc(selected.query)}&output=embed`;
 const directions=`https://www.google.com/maps/dir/?api=1&destination=${enc(selected.query)}`;
 return <div className="institutional-page bg-slate-50 min-h-screen">
  <Breadcrumb items={[{label:'Contact',href:'/contact'},{label:'Campus Map & Directions'}]} onNavigate={onNavigate}/>
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
   <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6"><div><p className="text-xs font-bold uppercase tracking-widest text-amber-700">Locate us</p><h1 className="text-3xl sm:text-4xl font-display font-bold text-blue-950 mt-2">Campus Map & Directions</h1><p className="mt-2 text-slate-600 max-w-3xl">Find academic departments, administrative offices and campus facilities at Jnana Bharathi. Select a destination and open turn-by-turn directions.</p></div><a href={directions} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-blue-950 text-white px-5 py-3 font-bold rounded-lg">Get Directions <ExternalLink className="w-4 h-4"/></a></div>
   <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
    <div className="flex border-b bg-slate-50"><button onClick={()=>setTab('google')} className={`px-5 py-4 font-bold ${tab==='google'?'bg-blue-950 text-white':'text-slate-700'}`}>GOOGLE MAP</button><button onClick={()=>setTab('university')} className={`px-5 py-4 font-bold ${tab==='university'?'bg-blue-950 text-white':'text-slate-700'}`}>UNIVERSITY MAP</button></div>
    <div className="grid lg:grid-cols-[330px_1fr] min-h-[650px]">
     <aside className="border-r p-4 bg-white"><div className="relative"><Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search department or facility" className="w-full border rounded-lg pl-9 pr-3 py-2.5 text-sm"/></div><div className="flex flex-wrap gap-2 my-4">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`text-xs px-3 py-1.5 rounded-full border ${category===c?'bg-amber-400 border-amber-400 text-blue-950 font-bold':'bg-white'}`}>{c}</button>)}</div><div className="space-y-2 max-h-[500px] overflow-auto">{filtered.map(p=><button key={p.name} onClick={()=>setSelected(p)} className={`w-full text-left p-3 rounded-lg border ${selected.name===p.name?'border-blue-900 bg-blue-50':'border-slate-200 hover:bg-slate-50'}`}><span className="flex gap-2 font-bold text-sm text-slate-900"><MapPin className="w-4 h-4 shrink-0 text-red-700"/>{p.name}</span><span className="text-xs text-slate-500 ml-6">{p.category}</span></button>)}</div></aside>
     <div className="relative bg-slate-100">
      {tab==='google'?<iframe title="Bangalore University Google Map" src={googleEmbed} className="w-full h-[650px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>:<div className="h-[650px] flex flex-col"><div className="px-4 py-3 bg-amber-50 border-b border-amber-200 text-sm text-amber-950"><b>University Map:</b> real campus roads and building geography. Use the destination list to locate a place; the final illustrated bird’s-eye layer will only be added after each location is verified.</div><iframe title="Jnana Bharathi University Map" src="https://www.openstreetmap.org/export/embed.html?bbox=77.493%2C12.932%2C77.523%2C12.963&layer=mapnik&marker=12.9465%2C77.5038" className="w-full flex-1 border-0" loading="lazy"/></div>}
      <div className="absolute left-4 bottom-4 right-4 sm:right-auto bg-white/95 border shadow-lg rounded-lg p-4 max-w-sm"><div className="flex items-start gap-3"><Map className="w-5 h-5 text-blue-900 mt-0.5"/><div><p className="font-bold text-blue-950">{selected.name}</p><p className="text-xs text-slate-500 mt-1">{selected.category} · Jnana Bharathi Campus</p><a href={directions} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 mt-2">Open directions <ExternalLink className="w-3.5 h-3.5"/></a></div></div></div>
     </div>
    </div>
   </section>
  </main>
 </div>
}
