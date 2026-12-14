// L057-trim: trim, trim_left, trim_right, trim_prefix, trim_suffix, trim_space (Go's unicode.IsSpace). Its row is
// in DESIGN.md "Leaves".
//
// OPA's trim family (topdown/builtins.go) is Go's strings.Trim and friends: trim, trim_left and trim_right cut
// any of the cutset's runes from both ends, the left or the right; trim_prefix and trim_suffix cut that exact
// string once when it stands at the end; trim_space cuts Go's unicode.IsSpace runes. Every operand is refused
// when it is not a string.

import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';

// Go's unicode.IsSpace: the Latin-1 spaces and the Unicode space category.
const GO_SPACE = new Set([
  '\t', '\n', '\v', '\f', '\r', ' ', '\u0085', '\u00a0', '\u1680',
  '\u2000', '\u2001', '\u2002', '\u2003', '\u2004', '\u2005', '\u2006', '\u2007',
  '\u2008', '\u2009', '\u200a', '\u2028', '\u2029', '\u202f', '\u205f', '\u3000',
]);

const strings = (name, [a, b]) => [operandOf(name, 1, a, 'string'), operandOf(name, 2, b, 'string')];

// `s` with runes of `cut` cut from the ends `left` and `right` name.
function cutRunes(s, cut, left, right) {
  const runes = [...s];
  let from = 0;
  let to = runes.length;
  while (left && from < to && cut.has(runes[from])) from += 1;
  while (right && to > from && cut.has(runes[to - 1])) to -= 1;
  return runes.slice(from, to).join('');
}

const trimWith = (name, left, right) => (args) => {
  const [s, cutset] = strings(name, args);
  return cutRunes(s, new Set([...cutset]), left, right);
};

defineBuiltin('trim', { fn: trimWith('trim', true, true) });
defineBuiltin('trim_left', { fn: trimWith('trim_left', true, false) });
defineBuiltin('trim_right', { fn: trimWith('trim_right', false, true) });
defineBuiltin('trim_prefix', {
  fn: (args) => {
    const [s, prefix] = strings('trim_prefix', args);
    return s.startsWith(prefix) ? s.slice(prefix.length) : s;
  },
});
defineBuiltin('trim_suffix', {
  fn: (args) => {
    const [s, suffix] = strings('trim_suffix', args);
    return suffix !== '' && s.endsWith(suffix) ? s.slice(0, -suffix.length) : s;
  },
});
defineBuiltin('trim_space', { fn: ([s]) => cutRunes(operandOf('trim_space', 1, s, 'string'), GO_SPACE, true, true) });
