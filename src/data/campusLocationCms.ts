export type CampusMapLocation={id:string;name:string;address:string;mapUrl:string};
export const campusLocationCmsKey='bu-campus-map-locations-v1';
export function loadCampusMapLocations(defaults:CampusMapLocation[]):CampusMapLocation[]{
 try{
  const raw=localStorage.getItem(campusLocationCmsKey);
  if(!raw)return defaults;
  const parsed=JSON.parse(raw);
  return Array.isArray(parsed)?parsed:defaults;
 }catch{return defaults}
}
export function saveCampusMapLocations(rows:CampusMapLocation[]){
 localStorage.setItem(campusLocationCmsKey,JSON.stringify(rows));
 window.dispatchEvent(new CustomEvent('bu-campus-locations-updated',{detail:rows}));
}
