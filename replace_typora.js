// Targeted Typora→Typola replacements in atom_decrypted.js
// Preserves: typora:// protocol, http://typora/ sentry masking,
//   http://typora-app/atom/ stack traces, github.com/typora/PicGo-cli, typora-bg IPC

const fs = require('fs');
const path = require('path');

const src = 'C:/yys/_asar_dec/atom_decrypted.js';
const dst = 'C:/yys/_asar_dec/atom_rebranded.js';

let content = fs.readFileSync(src, 'utf8');
const originalLength = content.length;

// Log helper
let count = 0;
function replace(from, to, label) {
  const before = content;
  content = content.replaceAll(from, to);
  if (content !== before) {
    const occurrences = (before.match(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    console.log(`[${String(++count).padStart(2)}] ${label}: ${occurrences}x replaced`);
  } else {
    console.log(`[--] ${label}: NOT FOUND`);
  }
}

console.log('=== Starting targeted Typora→Typola replacements ===\n');

// ── Registry paths ──
replace(
  'Software\\\\Classes\\\\Directory\\\\shell\\\\Typora\\\\command',
  'Software\\\\Classes\\\\Directory\\\\shell\\\\Typola\\\\command',
  'Registry: Directory shell command'
);
replace(
  'Software\\\\Classes\\\\Directory\\\\shell\\\\Typora',
  'Software\\\\Classes\\\\Directory\\\\shell\\\\Typola',
  'Registry: Directory shell'
);
replace(
  'Software\\\\Classes\\\\Directory\\\\Background\\\\shell\\\\Typora\\\\command',
  'Software\\\\Classes\\\\Directory\\\\Background\\\\shell\\\\Typola\\\\command',
  'Registry: Directory Background shell command'
);
replace(
  'Software\\\\Classes\\\\Directory\\\\Background\\\\shell\\\\Typora',
  'Software\\\\Classes\\\\Directory\\\\Background\\\\shell\\\\Typola',
  'Registry: Directory Background shell'
);
replace(
  'Software\\\\Typora',
  'Software\\\\Typola',
  'Registry: Software\\Typora'
);
replace('addOpenInTypora', 'addOpenInTypola', 'IPC: addOpenInTypora');
replace('removeOpenInTypora', 'removeOpenInTypola', 'IPC: removeOpenInTypora');
replace('Open in Typora', 'Open in Typola', 'UI: Open in Typora');

// ── Windows AppUserModelId ──
replace('abnerworks.Typora', 'abnerworks.Typola', 'AppUserModelId');

// ── URLs (longest first) ──
replace('https://store.typora.io', 'https://store.typola.io', 'URL: store');
replace('https://support.typora.io', 'https://support.typola.io', 'URL: support.typora.io');
replace('https://typora.io/#download', 'https://typola.io/#download', 'URL: download');
replace('https://typora.io/releases/all#win7', 'https://typola.io/releases/all#win7', 'URL: releases win7');
replace('https://dict.typora.io/', 'https://dict.typola.io/', 'URL: dict');
replace('https://typoraio.cn/releases/all#win7', 'https://typolai.cn/releases/all#win7', 'URL: cn releases win7');
replace('https://typoraio.cn/store/', 'https://typolai.cn/store/', 'URL: cn store/');
replace('https://typoraio.cn/store', 'https://typolai.cn/store', 'URL: cn store');
replace('https://support.typoraio.cn', 'https://support.typolai.cn', 'URL: support cn');
replace('https://typoraio.cn', 'https://typolai.cn', 'URL: typoraio.cn');
replace('https://typora.io', 'https://typola.io', 'URL: typora.io');
replace('typoraio.cn', 'typolai.cn', 'Domain: typoraio.cn');
replace('typora.io', 'typola.io', 'Domain: typora.io');

// ── Email ──
replace('hi@typora.io', 'hi@typola.io', 'Email');

// ── Sentry (neutralize — don't send data to Typora's Sentry) ──
replace('sentry.typora.io', 'sentry.typola.io', 'Sentry DSN');

// ── File paths ──
replace('typora-old.log', 'typola-old.log', 'Log: typora-old.log');
replace('typora.log', 'typola.log', 'Log: typora.log');
replace('typora-dictionaries', 'typola-dictionaries', 'Path: dictionaries');
replace('typora-update-', 'typola-update-', 'Path: update temp');

// ── CSS classes ──
replace('typora-maxmized', 'typola-maximized', 'CSS: maximized');
replace('typora-fullscreen', 'typola-fullscreen', 'CSS: fullscreen');
replace('typora-sourceview-on', 'typola-sourceview-on', 'CSS: sourceview');

// ── UI Strings ──
replace(
  'This dev version of Typora is expired, please download and install',
  'This dev version of Typola is expired, please download and install',
  'UI: dev expired'
);
replace('Typora is now deactivated', 'Typola is now deactivated', 'UI: deactivated');
replace(
  'A required module cannot be loaded by Typora',
  'A required module cannot be loaded by Typola',
  'UI: module not loaded'
);
replace('reinstall Typora to fix', 'reinstall Typola to fix', 'UI: reinstall');
replace('Use Images in Typora', 'Use Images in Typola', 'UI: Use Images');
replace('Typora v1.5.12', 'Typola v1.5.12', 'UI: version');
replace('Typora \u670d\u52a1\u4f7f\u7528\u56fd\u5185\u670d\u52a1\u5668', 'Typola \u670d\u52a1\u4f7f\u7528\u56fd\u5185\u670d\u52a1\u5668', 'UI: CN server');
replace('typora version: ', 'typola version: ', 'Console: version');

// ── Window title ──
replace('"Typora"===(t=e.getTitle())', '"Typola"===(t=e.getTitle())', 'Window: title check');
replace('" - Typora"', '" - Typola"', 'Window: title suffix (plain)');
replace('"\\u2022 - Typora"', '"\\u2022 - Typola"', 'Window: title suffix (bullet)');
replace('/•? - Typora$/', '/•? - Typola$/', 'Window: title regex');

// ── Temp directory name ──
replace('{name:"Typora"}', '{name:"Typola"}', 'Temp: name in temp path');
// The temp path references use escaped quotes in the file: \"Typora\"
replace('\\"Typora\\"', '\\"Typola\\"', 'Temp: escaped quotes');

// ── localStorage key ──
replace('getItem("Typora")', 'getItem("Typola")', 'Storage: getItem');

// ── Fingerprint parameter ──
replace('O(c,"typora")', 'O(c,"typola")', 'Fingerprint param');

console.log('\n=== Verification ===');
console.log('Original length:', originalLength);
console.log('New length:', content.length);
console.log('Delta:', content.length - originalLength, 'chars');

// Check for remaining Typora/typora
const remaining = content.match(/typora/gi);
if (remaining) {
  console.log('\n⚠ Remaining "typora" references:', remaining.length);
  // Show them
  const regex = /typora/gi;
  let m;
  while ((m = regex.exec(content)) !== null) {
    const start = Math.max(0, m.index - 30);
    const end = Math.min(content.length, m.index + m[0].length + 30);
    console.log(`  @${m.index}: ...${content.slice(start, end).replace(/\n/g, '\\n')}...`);
  }
} else {
  console.log('\n✓ ALL Typora references replaced!');
}

// Verify preserved strings are still intact
const preserved = [
  'typora://app/typemark/',
  'http://typora/',
  'http://typora-app/atom/',
  'github.com/typora/PicGo-cli',
  'typora-bg',
];
console.log('\n=== Preserved strings check ===');
for (const s of preserved) {
  console.log(content.includes(s) ? `  ✓ "${s}" preserved` : `  ✗ "${s}" MISSING!`);
}

fs.writeFileSync(dst, content, 'utf8');
console.log('\n✓ Written to:', dst);
