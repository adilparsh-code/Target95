import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitMathText } from '../src/lib/mathText.mjs';

const supers = (value) => splitMathText(value).filter((segment) => segment.type === 'sup').map((segment) => segment.value);

test('plain text stays plain text', () => {
  assert.deepEqual(splitMathText('A quadratic has two roots.'), [
    { type: 'text', value: 'A quadratic has two roots.' },
  ]);
  assert.deepEqual(supers('No caret here.'), []);
});

test('caret powers become superscript segments', () => {
  assert.deepEqual(splitMathText('x^2 + y^2'), [
    { type: 'text', value: 'x' },
    { type: 'sup', value: '2' },
    { type: 'text', value: ' + y' },
    { type: 'sup', value: '2' },
  ]);
});

test('fractional and signed exponents keep their exact value', () => {
  assert.deepEqual(supers('x^(1/2)'), ['1/2']);
  assert.deepEqual(supers('x^(3/2)'), ['3/2']);
  assert.deepEqual(supers('a^(-1/2)'), ['-1/2']);
  assert.deepEqual(supers('x^{3/2}'), ['3/2']);
});

test('nested and symbolic exponents are read as one segment', () => {
  assert.deepEqual(supers('2^(n(n+1)/2)'), ['n(n+1)/2']);
  assert.deepEqual(supers('∫₀^(π/2) sin x dx'), ['π/2']);
  assert.deepEqual(supers('3^(2k+2)'), ['2k+2']);
});

test('an unmatched or empty caret is left alone', () => {
  assert.deepEqual(splitMathText('x^(1/2'), [{ type: 'text', value: 'x^(1/2' }]);
  assert.deepEqual(splitMathText('x^ y'), [{ type: 'text', value: 'x^ y' }]);
});

test('HTML is never interpreted as markup', () => {
  assert.deepEqual(splitMathText('<script>alert(1)</script>'), [
    { type: 'text', value: '<script>alert(1)</script>' },
  ]);
});
