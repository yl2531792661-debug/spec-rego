// L058-case-reverse: lower, upper (Go's per-rune case maps), strings.reverse. Its row is in DESIGN.md "Leaves".
//
// OPA's lower and upper (topdown/builtins.go) are Go's strings.ToLower and ToUpper: each rune mapped by its
// simple case mapping, one rune to one rune, so a rune whose full mapping is several runes (ß, İ, the ligatures)
// stands unchanged, and Σ lowers to σ wherever it stands. strings.reverse is the string's runes in the other
// order, its error naming it `reverse` as OPA's does. Every operand is refused when it is not a string.

import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';

// `s` with each code point mapped by `map` when that mapping is a single code point, else left as it is.
function mapRunes(s, map) {
  return [...s].map((ch) => {
    const mapped = map(ch);
    return [...mapped].length === 1 ? mapped : ch;
  }).join('');
}

defineBuiltin('lower', { fn: ([s]) => mapRunes(operandOf('lower', 1, s, 'string'), (ch) => ch.toLowerCase()) });
defineBuiltin('upper', { fn: ([s]) => mapRunes(operandOf('upper', 1, s, 'string'), (ch) => ch.toUpperCase()) });
defineBuiltin('strings.reverse', { fn: ([s]) => [...operandOf('reverse', 1, s, 'string')].reverse().join('') });
