// L043-count: count over arrays, objects, sets and strings (code points). Its row is in DESIGN.md "Leaves".
//
// OPA's count (topdown/aggregates.go: builtinCount) is the length of an array, the number of keys of an object,
// the number of elements of a set, and the number of runes (code points) of a string; any other operand is the
// eval_type_error naming the four it allows.
//
// L005-eval answers count inside the evaluator (eval/eval/builtins.js SIMPLE_BUILTINS) as a stopgap until this
// leaf lands, counting a string's UTF-16 units and leaving a wrong operand undefined. Registering the table
// entry alone would never be reached, so this module also retires count from SIMPLE_BUILTINS: from then on the
// evaluator's builtin-table path (output argument, strict errors and all) calls the function below.

import { SIMPLE_BUILTINS } from '../eval/eval/builtins.js';
import { num } from '../core/number.js';
import { operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isArray, isObject, isSet, isString } from '../core/value.js';

function count([v]) {
  if (isString(v)) return num([...v].length);
  if (isArray(v)) return num(v.length);
  if (isObject(v) || isSet(v)) return num(v.size);
  throw operandTypeError('count', 1, v, 'array', 'object', 'set', 'string');
}

SIMPLE_BUILTINS.delete('count');

defineBuiltin('count', { fn: count });
