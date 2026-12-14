// L044-sum-product: sum and product (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('sum and product', () => {
  assert.deepEqual(bound("x := [sum([1,2,3]), sum({1,2}), sum([]), product([2,3,4]), product([])]"), [[6,3,0,24,1]]);
  assert.deepEqual(bound("x := sum([49649733057, 1])"), [49649733058]);
});
