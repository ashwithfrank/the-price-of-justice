// Scans /chapters for NN-slug.md files and writes chapters/chapters.json.
// Files starting with "draft-" are ignored (unpublished).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('../chapters/', import.meta.url);
const list = readdirSync(dir)
  .map(f => ({ f, m: f.match(/^(\d+)[-_ ]?.*\.md$/i) }))
  .filter(x => x.m)
  .map(({ f, m }) => {
    const text = readFileSync(new URL(f, dir), 'utf8');
    const h = text.match(/^#{1,6}\s+(.+)$/m);
    const title = (h ? h[1] : f.replace(/^\d+[-_ ]?/, '').replace(/\.md$/i, '').replace(/[-_]/g, ' ')).trim();
    return { n: parseInt(m[1], 10), file: f, title, words: text.split(/\s+/).filter(Boolean).length };
  })
  .sort((a, b) => a.n - b.n);
writeFileSync(new URL('chapters.json', dir), JSON.stringify(list, null, 2) + '\n');
console.log(`Manifest: ${list.length} chapters`);
