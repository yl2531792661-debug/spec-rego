// L054-types: is_array, is_boolean, is_null, is_number, is_object, is_set, is_string, type_name. Its row is in
// DESIGN.md "Leaves".
//
// OPA's type builtins (topdown/builtins.go: builtinIsArray and friends, builtinTypeName) answer by the value's
// type alone: the catalogue declares the operand `any`, so no operand is refused and none of these throws.
// core/value.js's typeName is OPA's name of a value's type, so each is_* is one comparison against it and
// type_name is it outright.

import { defineBuiltin } from '../core/registry.js';
import { typeName } from '../core/value.js';

const isType = (name) => ([v]) => typeName(v) === name;

defineBuiltin('is_array', { fn: isType('array') });
defineBuiltin('is_boolean', { fn: isType('boolean') });
defineBuiltin('is_null', { fn: isType('null') });
defineBuiltin('is_number', { fn: isType('number') });
defineBuiltin('is_object', { fn: isType('object') });
defineBuiltin('is_set', { fn: isType('set') });
defineBuiltin('is_string', { fn: isType('string') });
defineBuiltin('type_name', { fn: ([v]) => typeName(v) });
