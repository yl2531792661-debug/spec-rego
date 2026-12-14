// L050-object-get-keys: object.get and object.keys (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('object.get and object.keys', () => {
  assert.deepEqual(bound("x := [object.get({\"a\":1},\"a\",2), object.get({\"a\":1},\"b\",2), object.get({\"a\":{\"b\":[10,20]}},[\"a\",\"b\",1],2), object.get({\"a\":1},[],2)]"), [[1,2,20,{"a":1}]]);
  assert.deepEqual(bound("x := object.keys({\"b\":1,\"a\":2})"), [["a","b"]]);
});
