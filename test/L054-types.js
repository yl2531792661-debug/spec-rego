// L054-types: is_* and type_name over every type (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('is_* and type_name over every type', () => {
  assert.deepEqual(bound("x := [is_array([]), is_boolean(true), is_null(null), is_number(1.5), is_object({}), is_set(set()), is_string(\"s\")]"), [[true,true,true,true,true,true,true]]);
  assert.deepEqual(bound("x := [is_array({}), is_number(\"1\"), is_object([]), is_set({}), is_string(null)]"), [[false,false,false,false,false]]);
  assert.deepEqual(bound("x := [type_name(null), type_name(false), type_name(1), type_name(\"s\"), type_name([]), type_name({}), type_name({1})]"), [["null","boolean","number","string","array","object","set"]]);
});
