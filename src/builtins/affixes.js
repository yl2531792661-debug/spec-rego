// L056-affixes: startswith, endswith, strings.any_prefix_match, strings.any_suffix_match. Its row is in
// DESIGN.md "Leaves".
//
// OPA's startswith and endswith (topdown/builtins.go) are the string prefix and suffix tests, each operand
// refused when it is not a string. strings.any_prefix_match and strings.any_suffix_match take, on either side, a
// string or an array or set of strings, and hold when some string of the first side has some string of the
// second as a prefix (or suffix); both operands are checked whole before any matching, so a non-string element
// is the eval_type_error even behind a match, and an operand of another type names the three it allows.

import { operandElementError, operandOf, operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isArray, isSet, isString } from '../core/value.js';

const affix = (name, test) => ([a, b]) => test(operandOf(name, 1, a, 'string'), operandOf(name, 2, b, 'string'));

// The strings operand `pos` of `name` holds: itself, or the elements of its array or set, checked whole.
function stringsOf(name, pos, v) {
  if (isString(v)) return [v];
  if (!isArray(v) && !isSet(v)) throw operandTypeError(name, pos, v, 'string', 'set', 'array');
  const out = [...v];
  for (const x of out) {
    if (!isString(x)) throw operandElementError(name, pos, v, x, 'string');
  }
  return out;
}

const anyMatch = (name, test) => ([a, b]) => {
  const strings = stringsOf(name, 1, a);
  const affixes = stringsOf(name, 2, b);
  return strings.some((s) => affixes.some((p) => test(s, p)));
};

defineBuiltin('startswith', { fn: affix('startswith', (s, p) => s.startsWith(p)) });
defineBuiltin('endswith', { fn: affix('endswith', (s, p) => s.endsWith(p)) });
defineBuiltin('strings.any_prefix_match', {
  fn: anyMatch('strings.any_prefix_match', (s, p) => s.startsWith(p)),
});
defineBuiltin('strings.any_suffix_match', {
  fn: anyMatch('strings.any_suffix_match', (s, p) => s.endsWith(p)),
});
