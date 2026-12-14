// L048-array-reverse-flatten: array.reverse, array.flatten. Its row is in DESIGN.md "Leaves".
//
// OPA's array.reverse is the array's elements in the other order. array.flatten is the array with each element
// that is itself an array spread in its place, one level only: an array inside a spread element, and any other
// value (a set included), stands as it is. Either operand is refused when it is not an array.

import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { arrayOf, isArray } from '../core/value.js';

defineBuiltin('array.reverse', {
  fn: ([a]) => arrayOf([...operandOf('array.reverse', 1, a, 'array')].reverse()),
});
defineBuiltin('array.flatten', {
  fn: ([a]) => arrayOf(operandOf('array.flatten', 1, a, 'array').flatMap((x) => (isArray(x) ? [...x] : [x]))),
});
