// L039-rounding: abs, ceil, floor and round (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('abs, ceil, floor and round', () => {
  assert.deepEqual(bound("x := [abs(-1.50), abs(2), ceil(1.01), ceil(-1.5), floor(1.99), floor(-1.01), round(2.5), round(-2.5), round(2.4)]"), [[1.5,2,2,-1,1,-2,3,-3,2]]);
  assert.ok(rego({ query: "x := ceil(12345678901234567890.5)" }).includes("12345678901234567891"));
});
