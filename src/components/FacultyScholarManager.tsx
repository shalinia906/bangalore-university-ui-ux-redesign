import React, { useMemo, useState } from 'react';
import { X, RefreshCw, Save, ExternalLink } from 'lucide-react';
import { departmentProfiles } from '../data/departmentProfiles';
import { universityDepartments } from '../data/academics';
import { facultyScholarKey, type FacultyScholarOverrides, type FacultyScholarOverride, type ScholarMetrics } from '../data/facultyScholar';

type Props = { overrides: FacultyScholarOverrides; onChange: (key: string, value: FacultyScholarOverride) => void; onClose: () => void };
const metricFields = [
  ['citations','Total citations'],['citationsSince2021','Citations since 2021'],
  ['hIndex','h-index'],['hIndexSince2021','h-index since 2021'],
  ['i10Index','i10-index'],['i10IndexSince2021','i10-index since 2021'],
] as const;
export const FacultyScholarManager: React.FC<Props> = ({ overrides, onChange, onClose }) => {
  const faculty = useMemo(() => universityDepartments.flatMap(dept => (departmentProfiles[dept.id]?.faculty || []).map((row: any[], index: number) => ({ key: facultyScholarKey(dept.id,index), departmentId: dept.id, department: dept.name, index, name: row[0] || `Faculty ${index+1}` }))), []);
  const [selected,setSelected] = useState(faculty[0]?.key || '');
  const current = overrides[selected] || {};
  const [url,setUrl] = useState(current.url || '');
  const [metrics,setMetrics] = useState<ScholarMetrics>({...current.metrics});
  const [loading,setLoading] = useState(false);
  const [message,setMessage] = useState('');
  const choose = (key:string) => { setSelected(key); const value=overrides[key]||{}; setUrl(value.url||''); setMetrics({...value.metrics}); setMessage(''); };
  const save = () => { if(url && !/^https?:\/\/(scholar\.google\.(com|co\.in)|scholar\.googleusercontent\.com)\//i.test(url)) { setMessage('Enter the exact Google Scholar profile URL.'); return; } onChange(selected,{url:url.trim(),metrics}); setMessage('Saved. The public faculty profile will use these details.'); };
  const refresh = async () => { if(!url.trim()){setMessage('Enter a Google Scholar profile URL first.');return;} setLoading(true);setMessage('');try{const response=await fetch(`/api/google-scholar?url=${encodeURIComponent(url.trim())}`);const data=await response.json();if(!response.ok)throw new Error(data.error||'Unable to retrieve Google Scholar metrics.');setMetrics({...metrics,...data.metrics});setMessage('Metrics refreshed. Review and save the values.');}catch(error){setMessage(error instanceof Error?error.message:'Refresh failed. You can enter verified values manually.');}finally{setLoading(false);} };
  return <div className="fixed inset-0 z-[130] flex items-center justify-center bg-slate-950/65 p-4"><div className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white shadow-2xl">
    <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5"><div><p className="text-xs font-bold uppercase tracking-wider text-blue-700">Faculty academic profiles</p><h2 className="text-xl font-bold">Manage Google Scholar</h2><p className="mt-1 text-xs text-slate-500">Add or replace the exact profile URL and maintain verified metrics.</p></div><button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Close"><X/></button></header>
    <div className="grid gap-4 p-5"><label className="text-sm font-semibold">Faculty member<select value={selected} onChange={e=>choose(e.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal">{faculty.map(f=><option key={f.key} value={f.key}>{f.name} — {f.department}</option>)}</select></label>
      <label className="text-sm font-semibold">Google Scholar profile URL<input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://scholar.google.com/citations?user=..." className="mt-1 w-full rounded-lg border p-3 font-normal"/></label>
      <div className="flex flex-wrap gap-2"><button onClick={refresh} disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-blue-800 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"><RefreshCw className={`h-4 w-4 ${loading?'animate-spin':''}`}/>{loading?'Refreshing…':'Fetch / Refresh metrics'}</button>{url&&<a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold">Open profile <ExternalLink className="h-4 w-4"/></a>}</div>
      <div className="grid gap-3 sm:grid-cols-2">{metricFields.map(([key,label])=><label key={key} className="text-sm font-semibold">{label}<input value={metrics[key]||''} onChange={e=>setMetrics(v=>({...v,[key]:e.target.value}))} placeholder="Enter verified value" className="mt-1 w-full rounded-lg border p-3 font-normal"/></label>)}</div>
      {message&&<p role="status" className="rounded-lg bg-slate-100 p-3 text-sm text-slate-700">{message}</p>}
      <p className="text-xs leading-5 text-slate-500">Google Scholar may temporarily block automated retrieval. When that happens, enter the six values manually from the exact faculty profile; manual values remain available as the fallback.</p>
    </div><footer className="sticky bottom-0 flex justify-end gap-2 border-t bg-white p-5"><button onClick={onClose} className="rounded-lg border px-4 py-2.5 text-sm font-bold">Close</button><button onClick={save} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white"><Save className="h-4 w-4"/>Save profile</button></footer>
  </div></div>;
};
