// L056-affixes: startswith, endswith and any prefix/suffix match (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('startswith, endswith and any prefix/suffix match', () => {
  assert.deepEqual(bound("x := [startswith(\"abc\",\"ab\"), endswith(\"abc\",\"bc\"), startswith(\"abc\",\"\")]"), [[true,true,true]]);
  assert.deepEqual(bound("x := strings.any_prefix_match([\"a/b\",\"c/d\"], {\"a/\", \"x/\"})"), [true]);
  assert.deepEqual(bound("x := strings.any_suffix_match(\"a/b\", [\"/c\", \"/b\"])"), [true]);
  assert.deepEqual(bound("x := strings.any_prefix_match([], \"a\")"), [false]);
});
