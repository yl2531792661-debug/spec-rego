// L047-array-concat-slice: array.concat and array.slice (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('array.concat and array.slice', () => {
  assert.deepEqual(bound("x := array.concat([1,2],[3])"), [[1,2,3]]);
  assert.deepEqual(bound("x := [array.slice([1,2,3,4,5],1,3), array.slice([1,2,3],-1,2), array.slice([1,2,3],2,99), array.slice([1,2,3],2,1)]"), [[[2,3],[1,2],[3],[]]]);
});
