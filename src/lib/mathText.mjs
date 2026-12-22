// Split plain mathematical text into ordinary text and superscript segments.
//
// The chapter bank stores powers as caret notation in a few places, for example
// x^(1/2), 2^(n² − n) and ∫₀^(π/2). The renderer must show those as real
// superscripts without dangerouslySetInnerHTML, so this function returns plain
// data and the React component maps it to <sup> elements.
//
// Supported forms:
//   x^2            one token
//   x^(1/2)        a parenthesised exponent
//   x^{3/2}        a braced exponent
//   a^(-1/2)       a signed parenthesised exponent
//   ∫₀^(π/2)       an exponent containing symbols and spaces
//
// An unmatched or empty caret is left as ordinary text. Nothing in the input is
// interpreted as HTML.

const STOP_CHARS = new Set([' ', '\t', '\n', '\r', ',', ';', ':', '!', '?', ')', ']', '}', '|']);

function readDelimited(text, start, open, close) {
  let depth = 0;
  for (let index = start; index < text.length; index += 1) {
    if (text[index] === open) depth += 1;
    else if (text[index] === close) {
      depth -= 1;
      if (depth === 0) return { value: text.slice(start + 1, index), end: index + 1 };
    }
  }
  return null;
}

export function splitMathText(value) {
  if (typeof value !== 'string' || value.length === 0) return [];

  const segments = [];
  let text = '';

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (char !== '^') {
      text += char;
      continue;
    }

    const next = value[index + 1];
    if (!next) {
      text += char;
      continue;
    }

    let parsed = null;
    if (next === '(') parsed = readDelimited(value, index + 1, '(', ')');
    else if (next === '{') parsed = readDelimited(value, index + 1, '{', '}');
    else if (!STOP_CHARS.has(next)) {
      let end = index + 1;
      while (end < value.length && !STOP_CHARS.has(value[end])) end += 1;
      parsed = { value: value.slice(index + 1, end), end };
    }

    if (!parsed || !parsed.value.trim()) {
      text += char;
      continue;
    }

    if (text) {
      segments.push({ type: 'text', value: text });
      text = '';
    }
    segments.push({ type: 'sup', value: parsed.value });
    index = parsed.end - 1;
  }

  if (text) segments.push({ type: 'text', value: text });
  return segments;
}

export function hasPowerNotation(value) {
  return typeof value === 'string' && /\^[^\s]/.test(value);
}
