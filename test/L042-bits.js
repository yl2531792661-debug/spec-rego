// L042-bits: bits over arbitrary-precision integers (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('bits over arbitrary-precision integers', () => {
  assert.deepEqual(bound("x := [bits.and(7,9), bits.or(7,9), bits.xor(42,3), bits.negate(42), bits.lsh(1,3), bits.rsh(-8,2)]"), [[1,15,41,-43,8,-2]]);
  assert.ok(rego({ query: "x := bits.lsh(9223372036854775807, 1)" }).includes("18446744073709551614"));
  assert.deepEqual(bound("x := bits.and(7.0, 9)"), [1]);
});
