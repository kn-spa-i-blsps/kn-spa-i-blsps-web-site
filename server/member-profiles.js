const parse=(value)=>{try{return JSON.parse(value||'[]');}catch{return [];}};
export const hasPublicProfile=row=>!!row&&row.is_active===1&&row.profile_enabled===1&&!!String(row.bio_pl||'').trim();
export function publicProfile(row){
 if(!hasPublicProfile(row))return null;
 const socials=parse(row.socials);
 return {id:row.id,name:row.name,bio:{pl:row.bio_pl.trim(),en:(row.bio_en||row.bio_pl).trim()},socials:(Array.isArray(socials)?socials:[]).flatMap(link=>{
  if(!link||typeof link.url!=='string')return [];
  try{const u=new URL(link.url);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)return [];return [{label:String(link.label||link.name||u.hostname),url:u.href}];}catch{return [];}
 })};
}
