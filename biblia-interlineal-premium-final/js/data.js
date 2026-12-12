const ROOT = new URL('../data/', import.meta.url);
const cache = new Map();
export async function loadJson(path){
  if(cache.has(path)) return cache.get(path);
  const promise=(async()=>{const response=await fetch(new URL(path,ROOT));if(!response.ok)throw new Error(`No se pudo cargar ${path} (${response.status})`);if(path.endsWith('.gz')){if(!('DecompressionStream' in window))throw new Error('Este navegador no permite descomprimir los datos hebreos.');const stream=response.body.pipeThrough(new DecompressionStream('gzip'));return JSON.parse(await new Response(stream).text());}return response.json();})();
  cache.set(path,promise);try{return await promise}catch(e){cache.delete(path);throw e}
}
export const loadCatalog=()=>loadJson('bible_catalog.json');
export async function loadBook(bookId,edition='LXX',ntEdition='NA28'){
  let path;
  if(bookId.startsWith('lxx_')&&edition==='HEBREW')path=`hebrew_books/${bookId}.json.gz`;
  else if(bookId.startsWith('nt_')&&ntEdition==='HGIB')path=`nt_hgib_books/${bookId}.json.gz`;
  else path=`books/${bookId}.json`;
  const book=await loadJson(path);
  if(bookId.startsWith('nt_')&&['NA28','TR'].includes(ntEdition)){
    const witness=ntEdition;
    const chapters=book.chapters.map(ch=>({...ch,vs:ch.vs.map(v=>({...v,w:v.w.filter(w=>hasWitness(w,witness))})).filter(v=>v.w.length)})).filter(ch=>ch.vs.length);
    return {...book,chapters};
  }
  return book;
}
function hasWitness(w,witness){const raw=w.wit?.trim();if(!raw)return witness==='NA28'?w.ed?.toUpperCase().includes('N'):w.ed?.toUpperCase().includes('K');return raw.split(/[+«» ]/).includes(witness)}
export function flattenWords(verse){return (verse?.w||[]).map((w,i)=>({id:`${verse.v}-${i}`,position:i+1,greekForm:w.f||'',betaCode:w.b||'',transliteration:w.t||'',lemma:w.l||'',morphCode:w.m||'',strongsId:w.s||'',glossEs:w.g||'',editionTag:w.ed||'',witnesses:w.wit||'',corpusSource:w.corpusSource||''}))}
