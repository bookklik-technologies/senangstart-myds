import fs from 'node:fs';
import assert from 'node:assert/strict';
// i18n.js imports Vue and VitePress, so read the dictionary keys from source.
const src = fs.readFileSync('docs/.vitepress/theme/i18n.js', 'utf8');
const dict = src.slice(src.indexOf('export const ui'), src.indexOf('\n}\n'));
const keys = new Set([...dict.matchAll(/^\s*'((?:[^'\\]|\\.)*)':/gm)].map(m => m[1]));
const used = new Set();
for (const file of ['Layout.vue', 'Home.vue', 'Templates.vue']) {
  const vue = fs.readFileSync('docs/.vitepress/theme/' + file, 'utf8');
  for (const [, key] of vue.matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)) used.add(key);
}
// Keys passed to t() through variables.
for (const key of ['Both', 'Design only', 'Develop only', 'Desktop', 'Mobile', 'Snippet', 'Full HTML',
  'Native', 'Presentation', 'Navigation', 'Forms', 'Overlays', 'Activate a button to try local feedback.']) used.add(key);
const missing = [...used].filter(k => !keys.has(k));
assert.deepEqual(missing, [], 'Untranslated UI strings: ' + missing.join(' | '));
const ms = JSON.parse(fs.readFileSync('i18n/ms.json'));
const pages = fs.readdirSync('docs').filter(f => f.endsWith('.md'));
for (const page of pages) assert(fs.existsSync('docs/ms/' + page), 'No Malay page: ' + page);
assert(fs.existsSync('docs/public/coverage-ms.csv'));
console.log(`Malay UI: ${used.size} strings translated; ${Object.keys(ms.entries).length} catalog entries; ${pages.length} mirrored pages.`);
