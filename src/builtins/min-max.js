// L045-min-max: max, min over arrays and sets. Its row is in DESIGN.md "Leaves".
//
// OPA's max and min (topdown/aggregates.go: builtinMax, builtinMin) are the greatest and least element of an
// array or a set under the total order of values (core/value.js's compare, ast.Compare), and undefined on an
// empty one. Any other operand is the eval_type_error naming the two it allows.

import { operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { compare, isArray, isSet } from '../core/value.js';

function extreme(name, sign) {
  return ([v]) => {
    if (!isArray(v) && !isSet(v)) throw operandTypeError(name, 1, v, 'array', 'set');
    let best;
    for (const x of v) {
      if (best === undefined || compare(x, best) * sign > 0) best = x;
    }
    return best;
  };
}

defineBuiltin('max', { fn: extreme('max', 1) });
defineBuiltin('min', { fn: extreme('min', -1) });
