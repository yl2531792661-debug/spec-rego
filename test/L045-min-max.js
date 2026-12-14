// L045-min-max: max and min, empty undefined (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('max and min, empty undefined', () => {
  assert.deepEqual(bound("x := [max([1,3,2]), min([1,3,2]), max({1,3}), min({\"b\",\"a\"})]"), [[3,1,3,"a"]]);
  assert.deepEqual(bound("x := max([])"), []);
  assert.deepEqual(bound("x := min(set())"), []);
});
