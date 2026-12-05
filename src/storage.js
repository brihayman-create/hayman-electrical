const KEY='hayman-electrical-v1';
export const defaults={name:'Jack',speech:false,dailyGoal:5,extraRepetition:true,results:{}};
export function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
export function save(state){localStorage.setItem(KEY,JSON.stringify(state))}
export function exportProgress(){const blob=new Blob([JSON.stringify(load(),null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='hayman-electrical-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
export async function importProgress(file){const data=JSON.parse(await file.text());if(!data||typeof data!=='object'||typeof data.results!=='object'||Array.isArray(data.results))throw Error('Invalid progress file');save({...defaults,...data});return load()}
