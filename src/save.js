// Progress: kept in the player's own browser. A copy can be saved to a file and opened on another computer.
const KEY='nightmap1';let ok=true;
export const canSave=()=>ok;
export const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
export const write=sv=>{try{localStorage.setItem(KEY,JSON.stringify(sv));ok=true}catch(e){ok=false}return ok};
export const probe=()=>{try{localStorage.setItem(KEY+'t','1');ok=localStorage.getItem(KEY+'t')=='1';localStorage.removeItem(KEY+'t')}catch(e){ok=false}try{navigator.storage?.persist?.().catch(()=>{})}catch(e){}return ok};
const clean=(k,v)=>typeof v=='string'?v.replace(/<(?!\/?b>)[^>]*>?/g,''):v;
export const pack=sv=>JSON.stringify({game:'kota',v:1,at:new Date().toISOString().slice(0,10),sv});
// gives back a save, or null when the file is not one of ours
export function unpack(t){let o;try{o=JSON.parse(t,clean)}catch(e){return null}if(!o||o.game!='kota'||!o.sv||typeof o.sv!='object'||Array.isArray(o.sv))return null;const s=o.sv;for(const k of['c','le','ex'])if(s[k]!=null&&typeof s[k]!='object')return null;for(const k of['c','le'])for(const i in s[k]||{})if(typeof s[k][i]!='number')return null;if(s.bg!=null&&(typeof s.bg!='object'||!s.bg.m))return null;return s}
export function download(sv){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pack(sv)],{type:'application/json'}));a.download='Кота - напредък.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
export const pick=f=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const x=i.files[0];if(x)f(x.size>4e6?null:unpack(await x.text()))};i.click()};
