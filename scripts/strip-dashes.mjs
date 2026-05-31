import fs from 'fs';
import path from 'path';

const ROOT = 'src';
const exts = ['.ts', '.tsx'];
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (e.name === 'content' && d.includes('src')) continue; // skip legal docs
      walk(p);
    } else if (exts.includes(path.extname(e.name))) files.push(p);
  }
})(ROOT);

let total = 0;
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  const before = s;
  // 1) numeric ranges with en/em dash -> hyphen (24–36, 24—48)
  s = s.replace(/(\d)\s*[—–]\s*(\d)/g, '$1-$2');
  // 2) spaced em/en dash used as punctuation -> comma
  s = s.replace(/\s+[—–]\s+/g, ', ');
  // 3) any leftover em/en dash -> comma
  s = s.replace(/[—–]/g, ', ');
  // 4) tidy artifacts
  s = s.replace(/,\s*,/g, ',');
  s = s.replace(/\s+,/g, ',');
  s = s.replace(/,(\S)/g, ', $1');
  s = s.replace(/,\s*\./g, '.');
  s = s.replace(/\.\s*,/g, '. ');
  if (s !== before) {
    const count = (before.match(/[—–]/g) || []).length;
    total += count;
    fs.writeFileSync(f, s);
    console.log(`${f}: ${count} dashes`);
  }
}
console.log('TOTAL dashes removed:', total);
