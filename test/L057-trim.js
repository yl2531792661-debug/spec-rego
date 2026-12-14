// L057-trim: the trim family (DESIGN.md "Leaves"). Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (query) => JSON.parse(rego({ query })).map((row) => row.bindings?.x);

test('the trim family', () => {
  assert.deepEqual(bound("x := [trim(\"xxhixx\",\"x\"), trim_left(\"xxhi\",\"x\"), trim_right(\"hixx\",\"x\"), trim_prefix(\"foobar\",\"foo\"), trim_suffix(\"foobar\",\"bar\"), trim_space(\"  hi  \")]"), [["hi","hi","hi","bar","foo","hi"]]);
});
