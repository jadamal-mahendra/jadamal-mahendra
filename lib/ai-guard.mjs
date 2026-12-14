export function validateInput(value){
  if(!value||typeof value!=='object'||value.consent!==true||!['ask','role-fit'].includes(value.mode)||typeof value.input!=='string')return null;
  const input=value.input.trim(),limit=value.mode==='ask'?1000:10000;
  if(!input||input.length>limit)return null;
  return {mode:value.mode,input};
}
export function selectSources(ids,records){
  if(!Array.isArray(ids))return [];
  const unique=new Set(ids.filter(x=>typeof x==='string'));
  return records.filter(x=>unique.has(x.id)).map(({id,title,url})=>({id,title,url})).slice(0,8);
}
