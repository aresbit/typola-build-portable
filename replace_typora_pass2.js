// Second pass: fix remaining Typora references that the first script missed

const fs = require('fs');
const src = 'C:/yys/_asar_dec/atom_rebranded.js';

let content = fs.readFileSync(src, 'utf8');

let count = 0;
function replace(from, to, label) {
  const before = content;
  content = content.replaceAll(from, to);
  if (content !== before) {
    const regex = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const occurrences = (before.match(regex) || []).length;
    console.log(`[${String(++count).padStart(2)}] ${label}: ${occurrences}x replaced`);
  } else {
    console.log(`[--] ${label}: NOT FOUND`);
  }
}

console.log('=== Second pass: fixing remaining references ===\n');

// The file uses literal bullet character • (U+2022), not \u2022 escape
replace('"• - Typora"', '"• - Typola"', 'Window: bullet title literal');
replace('• - Typora', '• - Typola', 'Window: bullet title no quotes');

// Temp directory name — the pattern is +\"Typora\" or +"Typora"
replace('+"Typora"', '+ "Typola"', 'Temp: directory name');

// Check remaining
const remaining = content.match(/typora/gi) || [];
console.log('\n=== Remaining references:', remaining.length, '===');
if (remaining.length > 0) {
  const regex = /typora/gi;
  let m;
  while ((m = regex.exec(content)) !== null) {
    const start = Math.max(0, m.index - 20);
    const end = Math.min(content.length, m.index + m[0].length + 20);
    console.log(`  @${m.index}: ...${content.slice(start, end).replace(/\n/g, '\\n')}...`);
  }
} else {
  console.log('✓ All Typora references replaced!');
}

// Preserved check
console.log('\n=== Preserved check ===');
const preserved = [
  'typora://app/typemark/',
  'http://typora/',
  'http://typora-app/atom/',
  'github.com/typora/PicGo-cli',
  'typora-bg',
];
for (const s of preserved) {
  console.log(content.includes(s) ? `  ✓ "${s}"` : `  ✗ "${s}" MISSING!`);
}

fs.writeFileSync(src, content, 'utf8');
console.log('\n✓ Written updated file to:', src);
