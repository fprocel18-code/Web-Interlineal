import {loadJson} from './data.js';
const cache = new Map();
const digits = value => String(value||'').replace(/[^0-9]/g,'');
const strongVariants = id => { const n=digits(id); if(!n)return []; const p=String(Number(n)).padStart(4,'0'); return [...new Set([`${id[0]?.toUpperCase()}${p}`,`${id[0]?.toUpperCase()}${Number(n)}`,`${id[0]?.toLowerCase()}${Number(n)}`])]; };
async function get(name){if(!cache.has(name))cache.set(name,loadJson(name));return cache.get(name)}
export async function inspectWord(word,{bookId,chapter,verse,position,edition}={}){
 const hebrew=String(word.strongsId||'').startsWith('H')||edition==='HEBREW';
 const result={hebrew,strong:word.strongsId||'',strongEntry:null,tbesg:null,tflsj:null,morph:null,concordanceCount:null,macula:null,maculaVerse:null};
 if(result.strong){
  const dict=await get(hebrew?'diccionario_hebreo_strong.json':'diccionario_griego_strong.json');
  const n=digits(result.strong);result.strongEntry=dict.find(x=>String(x.id).toLowerCase()===`${hebrew?'h':'g'}${Number(n)}`)||null;
  const variants=strongVariants(result.strong);
  if(!hebrew){
   const tbesg=await get('tbesg_all.json');for(const k of variants){if(tbesg.byStrongs?.[k]){result.tbesg=tbesg.byStrongs[k];break}}
   const shard=Number(n)%20;const tf=await get(`tflsj/shard_${shard}.json`);for(const k of variants){if(tf[k]){result.tflsj=tf[k];break}}
  }
  const conc=await get(`concordance_${hebrew?'hebrew':'greek'}/shard_${Number(n)%20}.json`);
  for(const k of variants){if(Array.isArray(conc[k])){result.concordanceCount=conc[k].length;break}}
 }
 if(word.morphCode&&!hebrew){const tegmc=await get('stepbible_tegmc.json');result.morph=tegmc[word.morphCode]||null}
 if(bookId?.startsWith('nt_')&&!hebrew){try{const mac=await get(`macula_nt/${bookId}.json.gz`);const rows=mac[`${chapter}:${verse}`];if(rows){result.maculaVerse=rows;if(rows?.[position-1])result.macula=rows[position-1]}}catch{}}
 return result;
}
