// L046-sort: sort. Its row is in DESIGN.md "Leaves".
//
// OPA's sort (topdown/aggregates.go: builtinSort) is the elements of an array or a set as an array in the total
// order of values (core/value.js's compare, ast.Compare), duplicates of an array kept. Any other operand is the
// eval_type_error naming the two it allows.

import { operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { arrayOf, compare, isArray, isSet } from '../core/value.js';

function sort([v]) {
  if (!isArray(v) && !isSet(v)) throw operandTypeError('sort', 1, v, 'array', 'set');
  return arrayOf([...v].sort(compare));
}

defineBuiltin('sort', { fn: sort });
