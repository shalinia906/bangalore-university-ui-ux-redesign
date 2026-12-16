import { useEffect, useState } from 'react';
export type LicCmsRow={id:string;name:string;pdf:string};
export type ChairCmsRow={id:string;department:string;name:string;designation:string;tenure:string};
export type NotificationCmsRow={id:string;title:string;date:string;category:string;refNumber:string;summary:string;downloadUrl:string;fileSize:string};
export type DocumentCmsRow={id:string;title:string;year?:string;url:string};
export type CommitteeCmsRow={id:string;name:string;designation:string;details:string};
const SENATE='bu-cms-senate'; const STANDING_COMMITTEE='bu-cms-standing-committee-v2-full-2026'; const SYNDICATE='bu-cms-syndicate'; const FACULTIES='bu-cms-faculties'; const PLANNING_BOARD='bu-cms-planning-board';
const LIC='bu-cms-lic-rows'; const CHAIR='bu-cms-chair-rows'; const NOTIFICATIONS='bu-cms-notification-rows'; const AFFILIATED='bu-cms-affiliated-colleges'; const ANNUAL='bu-cms-annual-reports'; const STATUTES='bu-cms-statutes'; const ACHIEVEMENTS='bu-cms-achievements'; const ORGANOGRAM='bu-cms-organogram';
export function loadRows<T>(key:string,defaults:T[]):T[]{try{const v=localStorage.getItem(key);return v?JSON.parse(v):defaults}catch{return defaults}}
export function saveRows<T>(key:string,rows:T[]){localStorage.setItem(key,JSON.stringify(rows));window.dispatchEvent(new CustomEvent('bu-cms-change',{detail:{key}}));}
export const cmsKeys={LIC,CHAIR,NOTIFICATIONS,AFFILIATED,ANNUAL,STATUTES,ACHIEVEMENTS,ORGANOGRAM,SENATE,STANDING_COMMITTEE,SYNDICATE,FACULTIES,PLANNING_BOARD};

export function useCmsRows<T>(key:string,defaults:T[]):T[]{const [rows,setRows]=useState<T[]>(()=>loadRows(key,defaults));useEffect(()=>{const refresh=()=>setRows(loadRows(key,defaults));window.addEventListener('storage',refresh);window.addEventListener('bu-cms-change',refresh as EventListener);return()=>{window.removeEventListener('storage',refresh);window.removeEventListener('bu-cms-change',refresh as EventListener)}},[key]);return rows}
