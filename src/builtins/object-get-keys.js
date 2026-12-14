// L050-object-get-keys: object.get (a key or a path), object.keys. Its row is in DESIGN.md "Leaves".
//
// OPA's object.get (topdown/builtins.go: builtinObjectGet) is the value under a key of an object, or the default
// when there is none; a path (an array of keys) walks from the object through nested objects, arrays by integer
// index and sets by membership, and any step that cannot be taken gives the default, the empty path the object
// itself. The first operand is refused when it is not an object. object.keys is the set of an object's keys.

import { toBigInt } from '../core/number.js';
import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { equal, isArray, isNumber, isObject, isSet, setOf } from '../core/value.js';

// The value one path step `key` reaches in `v`, or undefined when the step cannot be taken.
function step(v, key) {
  if (isObject(v)) return v.has(key) ? v.get(key) : undefined;
  if (isArray(v) && isNumber(key)) {
    const i = toBigInt(key);
    return i !== null && i >= 0n && i < BigInt(v.length) ? v[Number(i)] : undefined;
  }
  if (isSet(v)) return v.values().find((x) => equal(x, key));
  return undefined;
}

function get([obj, key, fallback]) {
  const object = operandOf('object.get', 1, obj, 'object');
  if (!isArray(key)) return object.has(key) ? object.get(key) : fallback;
  let v = object;
  for (const k of key) {
    v = step(v, k);
    if (v === undefined) return fallback;
  }
  return v;
}

defineBuiltin('object.get', { fn: get });
defineBuiltin('object.keys', { fn: ([obj]) => setOf(operandOf('object.keys', 1, obj, 'object').keys()) });
