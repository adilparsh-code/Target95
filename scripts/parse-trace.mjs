import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const file = process.argv[2] ? resolve(__dirname, '..', process.argv[2]) : resolve(__dirname, '../src/app/data/boardprep/content/isc/class-12/physics/chapters/magnetic-effects.json');
const latin1 = readFileSync(file).toString('latin1');

let i = 0;
let inStr = false;
let esc = false;
const stack = [];
const lastOpenOffset = { open: -1, close: -1 };
const events = [];

function lineCol(offset) {
  const before = latin1.slice(0, offset);
  const line = before.split('\n').length;
  const col = offset - before.lastIndexOf('\n') - 1;
  return `${line}:${col + 1}`;
}

while (i < latin1.length) {
  const ch = latin1[i];
  if (esc) { esc = false; i++; continue; }
  if (ch === '\\' && inStr) { esc = true; i++; continue; }
  if (inStr) {
    if (ch === '\n') {
      events.push({ kind: 'NL_IN_STRING', offset: i, lc: lineCol(i) });
      break;
    }
    if (ch === '"') {
      inStr = false;
      events.push({ kind: 'ENDSTR', offset: i, lc: lineCol(i) });
      i++;
      continue;
    }
    i++;
    continue;
  }
  if (ch === '"') {
    inStr = true;
    events.push({ kind: 'STARTSTR', offset: i, lc: lineCol(i) });
    i++;
    continue;
  }
  if (ch === '{' || ch === '[') {
    stack.push({ open: ch, offset: i, lc: lineCol(i) });
    events.push({ kind: 'OPEN', ch, offset: i, lc: lineCol(i), depth: stack.length });
    i++;
    continue;
  }
  if (ch === '}' || ch === ']') {
    if (!stack.length) {
      events.push({ kind: 'CLOSE_WITHOUT_OPEN', ch, offset: i, lc: lineCol(i) });
      i++;
      continue;
    }
    const open = stack.pop().open;
    if (!((open === '{' && ch === '}') || (open === '[' && ch === ']'))) {
      events.push({ kind: 'MISMATCH', open, close: ch, offset: i, lc: lineCol(i), ctx: latin1.slice(Math.max(0, i - 60), i + 60) });
    }
    i++;
    continue;
  }
  if (ch === ',' || ch === ':') {
    events.push({ kind: 'PUNCT', ch, offset: i, lc: lineCol(i) });
    i++;
    continue;
  }
  if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
    events.push({ kind: 'WS', offset: i, lc: lineCol(i) });
    i++;
    continue;
  }
  if (ch === '-' || (ch >= '0' && ch <= '9')) {
    let start = i;
    while (i < latin1.length && ',]}\n\r\t: '.indexOf(latin1[i]) === -1) i++;
    events.push({ kind: 'NUM', offset: start, end: i - 1, lc: lineCol(start) });
    continue;
  }
  if (latin1.slice(i, i + 4) === 'true') {
    events.push({ kind: 'TRUE', offset: i, lc: lineCol(i) });
    i += 4;
    continue;
  }
  if (latin1.slice(i, i + 5) === 'false') {
    events.push({ kind: 'FALSE', offset: i, lc: lineCol(i) });
    i += 5;
    continue;
  }
  if (latin1.slice(i, i + 4) === 'null') {
    events.push({ kind: 'NULL', offset: i, lc: lineCol(i) });
    i += 4;
    continue;
  }
  events.push({ kind: 'BAD', ch: JSON.stringify(ch), offset: i, lc: lineCol(i), ctx: latin1.slice(Math.max(0, i - 60), i + 60) });
  break;
}

events.push({ kind: 'EOF', offset: latin1.length, depth: stack.length, stack });

const suspicious = events.filter(e =>
  e.kind === 'MISMATCH' ||
  e.kind === 'NL_IN_STRING' ||
  e.kind === 'CLOSE_WITHOUT_OPEN' ||
  e.kind === 'BAD'
);

console.log('file:', file);
console.log('bytes:', latin1.length);
console.log('events:', events.length);
console.log('stack at end:', stack.length, stack.map(s => s.lc).join(', '));
console.log('suspicious events:', suspicious.length);
for (const e of suspicious.slice(0, 20)) {
  console.log(JSON.stringify({ kind: e.kind, lc: e.lc, offset: e.offset, ctx: e.ctx || (latin1.slice(Math.max(0, e.offset - 60), e.offset + 60)) }));
}

const around114 = events.filter(e => {
  const line = e.lc.split(':')[0];
  const n = parseInt(line, 10);
  return !isNaN(n) && n >= 90 && n <= 140;
});
console.log('events on lines 90-140:', around114.length);
for (const e of around114.slice(0, 60)) {
  console.log(e.kind.padEnd(16), e.lc, e.ch ? e.ch : '');
}

if (!suspicious.length && stack.length) {
  const firstOpenNotClosed = stack[0];
  console.log('first unclosed open token at', firstOpenNotClosed.lc, 'offset', firstOpenNotClosed.offset);
  console.log('context:', latin1.slice(Math.max(0, firstOpenNotClosed.offset - 40), firstOpenNotClosed.offset + 120));
}
