import React, { useEffect, useState } from 'react';
import { ArrowLeft, Download, ExternalLink } from 'lucide-react';
import { cmsKeys, loadRows, type LicCmsRow } from '../data/simpleCms';

import sudhakara from '../assets/lic-reports/media_to_upload1680344011.pdf';
import udaya from '../assets/lic-reports/media_to_upload1680344041.pdf';
import kumara from '../assets/lic-reports/media_to_upload1680344075.pdf';
import dhananjaya from '../assets/lic-reports/media_to_upload1680344110.pdf';
import sailaja from '../assets/lic-reports/media_to_upload1680345350.pdf';
import govindaraju from '../assets/lic-reports/media_to_upload1680345802.pdf';
import gopinath from '../assets/lic-reports/media_to_upload1680345837.pdf';
import asha from '../assets/lic-reports/media_to_upload1680345878.pdf';
import prem from '../assets/lic-reports/media_to_upload1680345904.pdf';
import tvRaju from '../assets/lic-reports/media_to_upload1680345937.pdf';
import videya from '../assets/lic-reports/media_to_upload1680346216.pdf';
import deepa from '../assets/lic-reports/media_to_upload1680346252.pdf';
import sudheer from '../assets/lic-reports/media_to_upload1680346285.pdf';

type Props={onNavigate:(p:string)=>void};
export const defaultLicReports=[
 ['Dr. Sudhakara H, Member of the Syndicate, BUB',sudhakara],
 ['Mr. Udaya Kumar M, Member of the Syndicate, BUB',udaya],
 ['Mr. Kumara T, Member of the Syndicate, BUB',kumara],
 ['Dr. Dhananjaya B R, Member of the Syndicate, BUB',dhananjaya],
 ['Dr. M Sailaja, Member of the Syndicate, BUB',sailaja],
 ['Dr. Govindaraju, Member of the Syndicate, BUB',govindaraju],
 ['Mr. Gopinath, Member of the Syndicate, BUB',gopinath],
 ['Dr. M V Asha, Member of the Syndicate, BUB',asha],
 ['Mr. Prem Sohanlal, Member of the Syndicate, BUB',prem],
 ['Prof. T. V. Raju, Member of the Syndicate, BUB',tvRaju],
 ['Mr. Videya Belagode Shreekanta, Member of the Syndicate, BUB',videya],
 ['Dr. P Deepa Shenoy, Member of the Syndicate, BUB',deepa],
 ['Dr. Sudheer Pai K L, Member of the Syndicate, BUB',sudheer],
] as const;
const defaultRows:LicCmsRow[]=defaultLicReports.map(([name,pdf],i)=>({id:`lic-${i+1}`,name,pdf}));

export function LICReportsPage({onNavigate}:Props){
 const [reports,setReports]=useState<LicCmsRow[]>(()=>loadRows(cmsKeys.LIC,defaultRows));
 useEffect(()=>{const f=()=>setReports(loadRows(cmsKeys.LIC,defaultRows));window.addEventListener('bu-cms-change',f);window.addEventListener('storage',f);return()=>{window.removeEventListener('bu-cms-change',f);window.removeEventListener('storage',f)}},[]);
 return <div className="bg-slate-50 min-h-[70vh]">
  <section className="bg-[#073763] text-white"><div className="max-w-7xl mx-auto px-5 py-10"><p className="text-amber-300 font-bold uppercase tracking-wider text-sm">About BU · Affiliation</p><h1 className="text-3xl md:text-4xl font-bold mt-2">LIC Reports 2021-22</h1></div></section>
  <div className="max-w-7xl mx-auto px-5 py-8">
   <button onClick={()=>onNavigate('/about')} className="inline-flex items-center gap-2 text-[#073763] font-semibold mb-6"><ArrowLeft className="w-4 h-4"/>Back</button>
   <div className="bg-white border border-slate-200 shadow-sm overflow-hidden">
    <div className="p-5 border-b border-slate-200"><h2 className="text-xl font-bold text-slate-900">LOCAL INQUIRY COMMITTEE REPORTS OF THE YEAR 2021-22</h2><p className="text-slate-600 mt-1">Bangalore University LIC reports submitted by the respective Chairpersons.</p></div>
    <div className="overflow-x-auto"><table className="w-full border-collapse"><thead><tr className="bg-slate-100 text-left"><th className="p-4 border-b w-20">Sl.No</th><th className="p-4 border-b">Chairperson</th><th className="p-4 border-b w-48">Report</th></tr></thead><tbody>{reports.map((r,i)=><tr key={r.id} className="hover:bg-slate-50"><td className="p-4 border-b text-slate-600">{i+1}</td><td className="p-4 border-b font-medium text-slate-800">{r.name}</td><td className="p-4 border-b"><div className="flex gap-3"><a href={r.pdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-700 font-semibold"><ExternalLink className="w-4 h-4"/>View</a><a href={r.pdf} download className="inline-flex items-center gap-1 text-blue-700 font-semibold"><Download className="w-4 h-4"/>Download</a></div></td></tr>)}</tbody></table></div>
   </div>
  </div>
 </div>
}
