// L044-sum-product: sum, product. Its row is in DESIGN.md "Leaves".
//
// OPA's sum and product (topdown/aggregates.go) fold the elements of an array or a set of numbers with the
// arithmetic leaf's addition and multiplication, so an integer sum stays exact at any size; the empty sum is 0
// and the empty product 1. An operand that is not an array or a set, and an element that is not a number, are
// the eval_type_errors naming what was allowed.

import { num } from '../core/number.js';
import { operandElementError, operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isArray, isNumber, isSet } from '../core/value.js';
import { add, multiply } from './arith.js';

function fold(name, identity, op) {
  return ([v]) => {
    if (!isArray(v) && !isSet(v)) throw operandTypeError(name, 1, v, 'array', 'set');
    let acc = num(identity);
    for (const x of v) {
      if (!isNumber(x)) throw operandElementError(name, 1, v, x, 'number');
      acc = op(acc, x);
    }
    return acc;
  };
}

defineBuiltin('sum', { fn: fold('sum', 0, add) });
defineBuiltin('product', { fn: fold('product', 1, multiply) });
