// L043-count: count over arrays, objects, sets and strings (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('count over arrays, objects, sets and strings', () => {
  assert.deepEqual(bound("x := [count([1,2,3]), count({\"a\":1}), count({1,2}), count(\"héllo\"), count(\"😀a\"), count(\"\")]"), [[3,1,2,5,2,0]]);
});
