import assert from 'node:assert/strict';
import fs from 'node:fs';
import {highlightSource,sourceLines} from '../code-view.mjs';
import {copyPage, theme} from '../theme.mjs';
const entries = JSON.parse(fs.readFileSync('docs/.vitepress/theme/data.json'));
for (const item of entries) for (const snippet of [item.formatted, item.formattedMatch].filter(Boolean)) {
  const full = copyPage(snippet);
  for (const source of [snippet, full]) {
    const tokens = highlightSource(source);
    assert.equal(tokens.map(t => t.text).join(''), source, item.id);
    assert(tokens.some(t => t.type === 'tag'), item.id);
    assert.deepEqual(sourceLines(tokens).map(line => line.map(t => t.text).join('')), source.split('\n'), item.id);
  }
  assert.deepEqual(JSON.parse(full.match(/<script type="senangstart\/config">([^]*?)<\/script>/)[1]), {theme});
  assert.equal(full.includes('senangstart-actions.min.js'), snippet.includes('ss-data'));
  assert.equal(full.includes('senangstart-icon.min.js'), snippet.includes('ss-icon'));
}
console.log('Source round-trip and Full HTML config checks passed');
