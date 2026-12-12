import {loadBook} from './data.js';

const fold = value => String(value ?? '').normalize('NFC').trim().toLocaleLowerCase();
const foldForm = value => fold(value).replace(/[\u200b\u200c\u200d\uFEFF]/g, '').replace(/[.,;:!?··׃֑֖֛֢֣֤֥֦֧֪֚֭֮֒֓֔֕֗֘֙֜֝֞֟֠֡֨֩֫֬֯]/g, '');

export async function searchCorpus({query, mode, corpus, catalog, onProgress = () => {}}) {
  const q = mode === 'form' ? foldForm(query) : fold(query);
  if (!q) return {matches: [], scanned: 0, totalBooks: 0};
  const books = catalog.filter(meta => {
    if (corpus === 'nt') return meta.testament === 'NT';
    if (corpus === 'lxx' || corpus === 'hebrew') return meta.testament === 'LXX';
    return true;
  });
  const matches = [];
  for (let i = 0; i < books.length; i++) {
    const meta = books[i];
    onProgress({done: i, total: books.length, book: meta.nameEs});
    const edition = corpus === 'hebrew' ? 'HEBREW' : 'LXX';
    if (corpus === 'hebrew' && meta.testament !== 'LXX') continue;
    const book = await loadBook(meta.id, edition, 'NA28');
    for (const chapter of book.chapters || []) {
      for (const verse of chapter.vs || []) {
        const words = verse.w || [];
        const indexes = [];
        words.forEach((word, index) => {
          const value = mode === 'form' ? foldForm(word.f) : mode === 'lemma' ? fold(word.l) : fold(word.m);
          if (value === q || (mode === 'morph' && value && value.split(/[\s,;]+/).includes(q))) indexes.push(index);
        });
        if (indexes.length) {
          matches.push({bookId: meta.id, bookName: meta.nameEs, chapter: chapter.c, verse: verse.v,
            form: words.map(w => w.f || '').join(' '), gloss: words.map(w => w.g || '').filter(Boolean).join(' '),
            count: indexes.length, positions: indexes.map(n => n + 1), words: indexes.map(n => ({form: words[n].f || '', lemma: words[n].l || '', morph: words[n].m || '', strong: words[n].s || ''}))});
        }
      }
    }
  }
  onProgress({done: books.length, total: books.length, book: 'Finalizado'});
  return {matches, scanned: books.length, totalBooks: books.length};
}
