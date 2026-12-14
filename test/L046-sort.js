// L046-sort: sort over arrays and sets (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('sort over arrays and sets', () => {
  assert.deepEqual(bound("x := sort([3,1,2,1])"), [[1,1,2,3]]);
  assert.deepEqual(bound("x := sort({3,1,2})"), [[1,2,3]]);
  assert.deepEqual(bound("x := sort([{}, [], \"a\", 1, true, null, false])"), [[null,false,true,1,"a",[],{}]]);
});
