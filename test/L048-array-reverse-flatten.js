// L048-array-reverse-flatten: array.reverse and array.flatten (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('array.reverse and array.flatten', () => {
  assert.deepEqual(bound("x := array.reverse([1,2,3])"), [[3,2,1]]);
  assert.deepEqual(bound("x := array.flatten([[1,2],\"s\",[3,[4]], {5}])"), [[1,2,"s",3,[4],[5]]]);
});
