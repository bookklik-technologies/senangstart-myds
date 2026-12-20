// Tokenize source for display only. Vue renders the tokens as text, never as HTML.
const chunks = /<!--[^]*?-->|<!doctype[^>]*>|<script\b(?:"[^"]*"|'[^']*'|[^'">])*?>[^]*?<\/script\s*>|<\/?[a-z][\w:.-]*(?:"[^"]*"|'[^']*'|[^'">])*?>/gi;
const fields = /([^\s=/>]+)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+))?/g;
const literals = /("(?:\\.|[^"\\])*"\s*(?=:))|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?/g;
export function highlightSource(source) {
  const tokens = [];
  const add = (text, type = 'plain') => { if (text) tokens.push({ text, type }); };
  function parts(text, regex, use) {
    let last = 0;
    for (const match of text.matchAll(regex)) {
      add(text.slice(last, match.index));
      use(match);
      last = match.index + match[0].length;
    }
    add(text.slice(last));
  }
  function tag(text) {
    const [, opening, name, body, closing] = text.match(/^(<\/?)([\w:.-]+)([^]*?)(\/?>)$/);
    add(opening, 'punct');
    add(name, 'tag');
    parts(body, fields, ([, attr, equals, value]) => {
      add(attr, /^ss-/.test(attr) ? 'action' : /^(layout|space|visual)$/.test(attr) ? 'utility' : 'attr');
      add(equals, 'punct');
      add(value, 'string');
    });
    add(closing, 'punct');
  }
  parts(source, chunks, ([text]) => {
    if (/^<!/.test(text)) return add(text, 'comment');
    const script = text.match(/^(<script\b[^>]*>)([^]*?)(<\/script\s*>)$/i);
    if (!script) return tag(text);
    tag(script[1]);
    if (/senangstart\/config/i.test(script[1]))
      parts(script[2], literals, ([value, key]) => add(value, key ? 'attr' : value.startsWith('"') ? 'string' : 'action'));
    else add(script[2]);
    tag(script[3]);
  });
  return tokens;
}

// Keep each logical source line together even when a highlighted token spans lines.
export function sourceLines(tokens) {
  const lines = [[]];
  for (const {text, type} of tokens) {
    const parts = text.split('\n');
    for (const [i, piece] of parts.entries()) {
      if (i) lines.push([]);
      if (piece) lines.at(-1).push({text:piece,type});
    }
  }
  return lines;
}
