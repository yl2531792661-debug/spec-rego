// L042-bits: bits.and, bits.or, bits.xor, bits.negate, bits.lsh, bits.rsh over arbitrary-precision integers. Its
// row is in DESIGN.md "Leaves".
//
// OPA's bits builtins (topdown/builtins.go: builtinBitsAnd and friends) work on integers of any size: an operand
// that is not a number is the eval_type_error naming number, a number that is not an integer (7.2; 7.0 and 1e3
// are integers) is refused as a floating-point number, and a shift's count must in addition be unsigned. The
// operations themselves are the two's-complement ones on the whole integer, so bits.negate(x) is -x-1 and a right
// shift of a negative number keeps its sign.

import { isInteger, num, toBigInt } from '../core/number.js';
import { operandError, operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isNumber } from '../core/value.js';

// The integer `v` is, or the error OPA refuses it with at operand `pos` of `name`.
function integer(name, pos, v) {
  if (!isNumber(v)) throw operandTypeError(name, pos, v, 'number');
  if (!isInteger(v)) throw operandError(name, pos, 'must be integer number but got floating-point number');
  const n = toBigInt(v);
  if (n === null) throw operandError(name, pos, 'must be integer number but got floating-point number');
  return n;
}

// The shift count `v` is: an unsigned integer, refused in OPA's words when it is not.
function shiftCount(name, v) {
  if (!isNumber(v)) throw operandTypeError(name, 2, v, 'number');
  if (!isInteger(v)) {
    throw operandError(name, 2, 'must be an unsigned integer number but got a floating-point number');
  }
  const n = toBigInt(v);
  if (n === null || n < 0n) {
    throw operandError(name, 2, 'must be an unsigned integer number but got a negative integer');
  }
  return n;
}

const binary = (name, op) => ([a, b]) => num(op(integer(name, 1, a), integer(name, 2, b)));
const shift = (name, op) => ([a, b]) => num(op(integer(name, 1, a), shiftCount(name, b)));

defineBuiltin('bits.and', { fn: binary('bits.and', (x, y) => x & y) });
defineBuiltin('bits.or', { fn: binary('bits.or', (x, y) => x | y) });
defineBuiltin('bits.xor', { fn: binary('bits.xor', (x, y) => x ^ y) });
defineBuiltin('bits.negate', { fn: ([a]) => num(~integer('bits.negate', 1, a)) });
defineBuiltin('bits.lsh', { fn: shift('bits.lsh', (x, y) => x << y) });
defineBuiltin('bits.rsh', { fn: shift('bits.rsh', (x, y) => x >> y) });
