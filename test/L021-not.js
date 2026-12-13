// L021-not: negation. Expected outcomes are OPA v1.23.0's: `not expr` holds when `expr` is undefined or
// false, and is undefined when `expr` holds with any other value.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const input = '{"a":[1,2],"s":"x","f":false,"o":{"k":1}}';
const run = (query, extra = {}) => rego({ query, input, ...extra });
const holds = (text) => `[{"expressions":[{"text":${JSON.stringify(text)},"value":true}]}]`;

test('a negated false or undefined expression holds', () => {
  assert.equal(run('not false'), holds('not false'));
  assert.equal(run('not input.zzz'), holds('not input.zzz'));
  assert.equal(run('not input.f'), holds('not input.f'));
  assert.equal(run('x := false; not x'),
    '[{"bindings":{"x":false},"expressions":[{"text":"x := false","value":true},{"text":"not x","value":true}]}]');
});

test('a negated expression that holds is undefined, whatever value it holds with', () => {
  for (const query of ['not true', 'not 1', 'not 0', 'not ""', 'not null', 'not input.s', 'not input.a', 'not input.o']) {
    assert.equal(run(query), '[]', query);
  }
});

test('a negated call or comparison is decided by whether it holds', () => {
  assert.equal(run('not 1 = 2'), holds('not 1 = 2'));
  assert.equal(run('not 1 = 1'), '[]');
  assert.equal(run('x := 1; not x == 2'),
    '[{"bindings":{"x":1},"expressions":[{"text":"x := 1","value":true},{"text":"not x == 2","value":true}]}]');
  assert.equal(run('x := 1; not x == 1'), '[]');
  assert.equal(run('not input.a[5] = 1'), holds('not input.a[5] = 1'));
});

test('variables bound around the negation are seen, and its bindings do not escape', () => {
  assert.equal(run('k := "s"; not input[k] = "y"'),
    '[{"bindings":{"k":"s"},"expressions":[{"text":"k := \\"s\\"","value":true},'
    + '{"text":"not input[k] = \\"y\\"","value":true}]}]');
  assert.equal(run('k := "s"; not input[k] = "x"'), '[]');
});

test('negation in a rule body', () => {
  const modules = ['package t\n\np if { not input.zzz }\n\nq if { not input.s }\n'];
  assert.equal(run('data.t.p', { modules }), holds('data.t.p'));
  assert.equal(run('data.t.q', { modules }), '[]');
});

test('a negated call under with needs its arguments defined', () => {
  assert.equal(run('not input.zzz == 1'), '[]');
  assert.equal(run('not input.x == 1 with input as {}'), '[]');
  assert.equal(run('not input.x == 1 with input as {"x":2}'),
    holds('not input.x == 1 with input as {"x":2}'));
  assert.equal(run('not input.x = 1 with input as {}'), holds('not input.x = 1 with input as {}'));
});

test('an assignment under not is a compile error, and a second not does not parse', () => {
  assert.throws(() => run('not x := 1'), (err) => {
    assert.deepEqual([err.name, err.code, err.message],
      ['RegoError', 'rego_compile_error', 'cannot assign vars inside negated expression']);
    return true;
  });
  assert.throws(() => run('not not true'), (err) => err.code === 'rego_parse_error');
});
