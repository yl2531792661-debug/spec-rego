// L047-array-concat-slice: array.concat, array.slice. Its row is in DESIGN.md "Leaves".
//
// OPA's array.concat is the two arrays joined, each operand refused when it is not an array. array.slice is the
// elements from a start index up to a stop index, both clamped into the array (a negative index is 0, not a count
// from the end), and empty when the clamped stop does not pass the clamped start; an index that is not an
// integer number is refused as a floating-point number.

import { isInteger, toBigInt } from '../core/number.js';
import { operandError, operandOf, operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { arrayOf, isNumber } from '../core/value.js';

// The index `v` is at operand `pos`, clamped to [0, length].
function index(pos, v, length) {
  if (!isNumber(v)) throw operandTypeError('array.slice', pos, v, 'number');
  if (!isInteger(v)) throw operandError('array.slice', pos, 'must be integer number but got floating-point number');
  const n = toBigInt(v);
  if (n === null) return v.text.startsWith('-') ? 0 : length;
  if (n < 0n) return 0;
  return n > BigInt(length) ? length : Number(n);
}

defineBuiltin('array.concat', {
  fn: ([a, b]) => arrayOf([...operandOf('array.concat', 1, a, 'array'), ...operandOf('array.concat', 2, b, 'array')]),
});
defineBuiltin('array.slice', {
  fn: ([a, start, stop]) => {
    const arr = operandOf('array.slice', 1, a, 'array');
    const from = index(2, start, arr.length);
    const to = index(3, stop, arr.length);
    return arrayOf(arr.slice(from, Math.max(from, to)));
  },
});
