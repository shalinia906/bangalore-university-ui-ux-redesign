import React,{useMemo,useState} from 'react';
import { Plus,Pencil,Trash2,Save,X,Search,MapPin,ArrowUp,ArrowDown,RotateCcw } from 'lucide-react';
import { jnanaBharathiCampusLocations } from '../data/jnanaBharathiCampusLocations';
import { departmentLocations,mainGateLocation } from '../data/departmentLocations';
import { loadCampusMapLocations,saveCampusMapLocations,type CampusMapLocation } from '../data/campusLocationCms';

const defaults=():CampusMapLocation[]=>{
 const departments=Object.entries(departmentLocations).map(([id,x])=>({id:`department-${id}`,name:id.replace(/^dept-/,'').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase()),address:x.address,mapUrl:x.mapUrl}));
 return [{id:'main-gate',name:'Bangalore University Main Gate',address:'Bangalore University Main Gate, Jnana Bharathi Campus, Bengaluru – 560056',mapUrl:mainGateLocation.mapUrl},...jnanaBharathiCampusLocations.map(x=>({...x,id:`campus-${x.id}`})),...departments].filter((x,i,a)=>a.findIndex(y=>y.mapUrl===x.mapUrl)===i);
};

export default function CampusLocationManager({onClose}:{onClose:()=>void}){
 const [rows,setRows]=useState<CampusMapLocation[]>(()=>loadCampusMapLocations(defaults()));
 const [query,setQuery]=useState(''); const [editing,setEditing]=useState<CampusMapLocation|null>(null); const [isNew,setIsNew]=useState(false);
 const filtered=useMemo(()=>rows.map((r,index)=>({r,index})).filter(x=>(x.r.name+' '+x.r.address).toLowerCase().includes(query.toLowerCase())),[rows,query]);
 const add=()=>{setIsNew(true);setEditing({id:`custom-${Date.now()}`,name:'',address:'',mapUrl:''})};
 const saveEdit=()=>{if(!editing?.name.trim())return alert('Location name is required.');if(!editing.address.trim())return alert('Complete address is required.');if(!editing.mapUrl.trim())return alert('Google Maps link is required.');setRows(v=>isNew?[...v,editing]:v.map(x=>x.id===editing.id?editing:x));setEditing(null);setIsNew(false)};
 const del=(id:string)=>{if(confirm('Delete this campus location from the University Map?'))setRows(v=>v.filter(x=>x.id!==id))};
 const move=(id:string,d:-1|1)=>setRows(v=>{const a=[...v],i=a.findIndex(x=>x.id===id),j=i+d;if(i<0||j<0||j>=a.length)return v;[a[i],a[j]]=[a[j],a[i]];return a});
 const persist=()=>{saveCampusMapLocations(rows);alert('Campus locations saved. The University Map is updated.');onClose()};
 const reset=()=>{if(confirm('Restore the original saved campus location list?'))setRows(defaults())};
 return <div className="fixed inset-0 z-[140] overflow-auto bg-slate-100">
  <div className="sticky top-0 z-20 flex items-center justify-between bg-[#002147] px-5 py-3 text-white"><div><p className="text-xs font-bold uppercase tracking-widest text-amber-300">Locate Us CMS</p><h2 className="text-xl font-bold">Campus Map Location Manager</h2></div><button onClick={onClose} className="rounded-lg bg-white/10 p-2"><X/></button></div>
  <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
   <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4"><div><p className="font-bold text-slate-900">{rows.length} campus locations</p><p className="text-sm text-slate-500">Changes here control Home → Locate Us → University Map. Add any left-out campus location or maintain the existing ones.</p></div><div className="flex gap-2"><button onClick={reset} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-bold"><RotateCcw className="h-4 w-4"/>Reset</button><button onClick={add} className="flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white"><Plus className="h-4 w-4"/>Add Location</button></div></div>
   <div className="mt-4 flex items-center gap-2 rounded-xl border bg-white p-3"><Search className="h-5 w-5 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search location or address..." className="w-full outline-none"/></div>
   <div className="mt-4 overflow-auto rounded-xl border bg-white"><table className="w-full min-w-[1050px] border-collapse"><thead className="bg-[#002147] text-white"><tr><th className="p-3 text-left">#</th><th className="p-3 text-left">Location</th><th className="p-3 text-left">Complete Address</th><th className="p-3 text-left">Map</th><th className="p-3 text-left">Order</th><th className="p-3 text-left">Actions</th></tr></thead><tbody>
    {filtered.map(({r,index})=><tr key={r.id} className="border-b align-top"><td className="p-3">{index+1}</td><td className="p-3 font-bold">{r.name}</td><td className="max-w-xl p-3 text-sm text-slate-600">{r.address}</td><td className="p-3"><a href={r.mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-blue-700"><MapPin className="h-4 w-4"/>Open</a></td><td className="p-3"><div className="flex gap-1"><button onClick={()=>move(r.id,-1)} className="rounded border p-2"><ArrowUp className="h-4 w-4"/></button><button onClick={()=>move(r.id,1)} className="rounded border p-2"><ArrowDown className="h-4 w-4"/></button></div></td><td className="p-3"><div className="flex gap-2"><button onClick={()=>{setIsNew(false);setEditing({...r})}} className="flex items-center gap-1 rounded bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800"><Pencil className="h-4 w-4"/>Edit</button><button onClick={()=>del(r.id)} className="flex items-center gap-1 rounded bg-red-50 px-3 py-2 text-xs font-bold text-red-700"><Trash2 className="h-4 w-4"/>Delete</button></div></td></tr>)}
   </tbody></table></div>
   <div className="sticky bottom-0 mt-4 flex justify-end gap-2 border-t bg-white p-4 shadow-lg"><button onClick={onClose} className="rounded-lg border px-5 py-2.5 font-bold">Cancel</button><button onClick={persist} className="flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 font-bold text-white"><Save className="h-5 w-5"/>Save Changes</button></div>
  </div>
  {editing&&<div className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/60 p-4"><div className="w-full max-w-2xl rounded-xl bg-white shadow-2xl"><div className="flex items-center justify-between border-b p-5"><div><p className="text-xs font-bold uppercase text-emerald-700">{isNew?'New location':'Edit location'}</p><h3 className="text-xl font-bold">{isNew?'Add Campus Location':editing.name}</h3></div><button onClick={()=>setEditing(null)}><X/></button></div><div className="space-y-4 p-5">
   <label className="block text-sm font-bold">Location Name<input value={editing.name} onChange={e=>setEditing({...editing,name:e.target.value})} className="mt-1 w-full rounded-lg border p-3 font-normal" placeholder="Department / building / facility name"/></label>
   <label className="block text-sm font-bold">Complete Address<textarea rows={4} value={editing.address} onChange={e=>setEditing({...editing,address:e.target.value})} className="mt-1 w-full rounded-lg border p-3 font-normal" placeholder="Paste the complete address"/></label>
   <label className="block text-sm font-bold">Google Maps Link<input value={editing.mapUrl} onChange={e=>setEditing({...editing,mapUrl:e.target.value})} className="mt-1 w-full rounded-lg border p-3 font-normal" placeholder="https://maps.app.goo.gl/..."/></label>
   <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Use the exact Google Maps pin for the location. This controls the interactive University Map.</p>
  </div><div className="flex justify-end gap-2 border-t p-5"><button onClick={()=>setEditing(null)} className="rounded-lg border px-4 py-2.5 font-bold">Cancel</button><button onClick={saveEdit} className="flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 font-bold text-white"><Save className="h-4 w-4"/>Save Location</button></div></div></div>}
 </div>
}
