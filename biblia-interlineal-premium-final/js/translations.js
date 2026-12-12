import {loadJson} from './data.js';
const FILES={RVR1960:'RVR1960_vid_149.json',NVI:'NVI_vid_1637.json',RVA2015:'RVA2015_vid_1782.json',TLA:'TLA_vid_176.json',DHHS94:'DHHS94_vid_1846.json',TNM2019:'TNM 2019.json',TNM1987:'TNM 1987.json'};
const USFM_TO_ID={GEN:'lxx_gen',EXO:'lxx_exod',LEV:'lxx_lev',NUM:'lxx_num',DEU:'lxx_deut',JOS:'lxx_josh_b',JDG:'lxx_judg_b',RUT:'lxx_ruth','1SA':'lxx_1sam','2SA':'lxx_2sam','1KI':'lxx_1kgs','2KI':'lxx_2kgs','1CH':'lxx_1chr','2CH':'lxx_2chr',EZR:'lxx_ezra',NEH:'lxx_neh',EST:'lxx_esth',JOB:'lxx_job',PSA:'lxx_ps',PRO:'lxx_prov',ECC:'lxx_qoh',SNG:'lxx_cant',ISA:'lxx_isa',JER:'lxx_jer',LAM:'lxx_lam',EZK:'lxx_ezek',DAN:'lxx_dan_th',HOS:'lxx_hos',JOL:'lxx_joel',AMO:'lxx_amos',OBA:'lxx_obad',JON:'lxx_jonah',MIC:'lxx_mic',NAM:'lxx_nah',HAB:'lxx_hab',ZEP:'lxx_zeph',HAG:'lxx_hag',ZEC:'lxx_zech',MAL:'lxx_mal',MAT:'nt_mat',MRK:'nt_mrk',LUK:'nt_luk',JHN:'nt_jhn',ACT:'nt_act',ROM:'nt_rom','1CO':'nt_1co','2CO':'nt_2co',GAL:'nt_gal',EPH:'nt_eph',PHP:'nt_php',COL:'nt_col','1TH':'nt_1th','2TH':'nt_2th','1TI':'nt_1ti','2TI':'nt_2ti',TIT:'nt_tit',PHM:'nt_phm',HEB:'nt_heb',JAS:'nt_jas','1PE':'nt_1pe','2PE':'nt_2pe','1JN':'nt_1jn','2JN':'nt_2jn','3JN':'nt_3jn',JUD:'nt_jud',REV:'nt_rev'};
const cache=new Map();
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export const translationOptions=Object.keys(FILES);
export const translationLabels={RVR1960:'Reina-Valera 1960',NVI:'Nueva Versión Internacional',RVA2015:'Reina-Valera Actualizada 2015',TLA:'Traducción en Lenguaje Actual',DHHS94:'Dios Habla Hoy 1994',TNM2019:'Traducción del Nuevo Mundo 2019',TNM1987:'Traducción del Nuevo Mundo 1987'};
async function loadTranslation(id){if(!FILES[id])throw new Error('Traducción no disponible');if(!cache.has(id))cache.set(id,loadJson(FILES[id]));return cache.get(id)}
export async function loadTranslationVerse(id,bookMeta,chapter,verse){
 const data=await loadTranslation(id);let book;
 if(id==='TNM2019'||id==='TNM1987'){
  const aliases={lxx_cant:['Cantares','Cantar de los Cantares'],lxx_qoh:['Eclesiastés'],nt_mat:['Mateo'],nt_mrk:['Marcos'],nt_luk:['Lucas'],nt_jhn:['Juan']};
  const names=[bookMeta.nameEs,...(aliases[bookMeta.id]||[])].map(norm);
  book=data.books?.find(b=>names.includes(norm(b.name)));
  const ch=book?.chapters?.find(c=>Number(c.chapter)===Number(chapter));
  const v=ch?.verses?.find(v=>Number(v.verse)===Number(verse));
  return {text:v?.text||'Versículo no disponible en esta edición.',title:data.metadata?.name||id,source:data.metadata?.publisher||id};
 }
 const usfm=Object.entries(USFM_TO_ID).find(([,bookId])=>bookId===bookMeta.id)?.[0];
 book=data.books?.find(b=>b.usfm===usfm);
 const ch=book?.chapters?.find(c=>Number(String(c.usfm||'').split('.').pop())===Number(chapter));
 const item=ch?.items?.find(it=>it.type==='verse'&&(it.verse_numbers||[]).some(n=>Number(n)===Number(verse)));
 const text=(item?.lines||[]).join(' ').trim();
 return {text:text||'Versículo no disponible en esta edición.',title:data.local_title||data.local_abbreviation||id,source:data.publisher||id,copyright:data.copyright||''};
}
