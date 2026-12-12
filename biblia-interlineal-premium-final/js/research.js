import {loadJson} from './data.js';
const cache=new Map();
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().trim();
async function cached(path){if(!cache.has(path))cache.set(path,loadJson(path));return cache.get(path)}
function parseStrong(q){const m=String(q).trim().match(/^([gh])\s*0*(\d+)$/i);return m?`${m[1].toUpperCase()}${Number(m[2])}`:null}
export async function globalConcordance(query,catalog){
 const q=String(query??'').trim();if(!q) return {query:q,lemmas:[],refs:[],total:0,kind:'empty'};
 const strong=parseStrong(q);let lemmaRows=[];
 if(strong){lemmaRows=(await cached(strong[0]==='H'?'hebrew_lemma_index.json.gz':'lemma_index.json')).filter(x=>String(x.s||'').toUpperCase()===strong);}
 else {const hebrewQuery=/[\u0590-\u05ff]/.test(q);const all=await cached(hebrewQuery?'hebrew_lemma_index.json.gz':'lemma_index.json');lemmaRows=all.filter(x=>[x.l,x.c,x.f].some(v=>v&&norm(v)===norm(q)));}
 const strongIds=[...new Set([...(strong?[strong]:[]),...lemmaRows.map(x=>String(x.s||'').toUpperCase()).filter(Boolean)])];
 const refsMap=new Map();
 for(const id of strongIds){const n=Number(id.slice(1));const shard=await cached(`concordance_${id[0]==='H'?'hebrew':'greek'}/shard_${n%20}.json`);for(const ref of shard[id]||[]){const [bi,ch,vs]=String(ref).split('|').map(Number);const meta=catalog[bi];if(!meta||!ch||!vs)continue;const key=`${meta.id}|${ch}|${vs}`;if(!refsMap.has(key))refsMap.set(key,{bookId:meta.id,bookName:meta.nameEs,chapter:ch,verse:vs,strong:id});}}
 const refs=[...refsMap.values()].sort((a,b)=>catalog.findIndex(x=>x.id===a.bookId)-catalog.findIndex(x=>x.id===b.bookId)||a.chapter-b.chapter||a.verse-b.verse);
 return {query:q,kind:strong?'strong':'lemma',lemmas:lemmaRows,refs,total:refs.length,strongIds};
}
