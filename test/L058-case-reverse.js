// L058-case-reverse: lower, upper and strings.reverse (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('lower, upper and strings.reverse', () => {
  assert.deepEqual(bound("x := [lower(\"AbC\"), upper(\"aBc\"), strings.reverse(\"ab😀\")]"), [["abc","ABC","😀ba"]]);
  assert.deepEqual(bound("x := [upper(\"ß\"), lower(\"İ\")]"), [["ß","İ"]]);
});
