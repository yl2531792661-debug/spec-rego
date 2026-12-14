// L039-rounding: abs, ceil, floor, round. Its row is in DESIGN.md "Leaves".
//
// OPA's abs, ceil, floor and round (topdown/builtins.go) over the number's exact decimal value: abs drops the
// sign, ceil and floor are the integers above and below, and round is the nearest integer, a half rounding away
// from zero. An operand that is not a number is the eval_type_error naming number. The result is written as a
// plain integer or decimal with no trailing zeros, as OPA writes it.

import { decimalOf, num } from '../core/number.js';
import { operandTypeError } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isNumber } from '../core/value.js';

function number(name, v) {
  if (!isNumber(v)) throw operandTypeError(name, 1, v, 'number');
  return v;
}

// The plain decimal text of sign x 0.digits x 10^exp (decimalOf's shape), no trailing zeros in the fraction.
function plainText(sign, digits, exp) {
  if (sign === 0 || digits === '') return '0';
  const point = Number(exp);
  let text;
  if (point <= 0) text = `0.${'0'.repeat(-point)}${digits}`;
  else if (point >= digits.length) text = digits + '0'.repeat(point - digits.length);
  else text = `${digits.slice(0, point)}.${digits.slice(point)}`;
  return sign < 0 ? `-${text}` : text;
}

function abs([v]) {
  const d = decimalOf(number('abs', v));
  if (d.exp > 100000n || d.exp < -100000n) return num(v.text.replace(/^-/, ''));
  return num(plainText(Math.abs(d.sign), d.digits, d.exp));
}

// The integer `v` rounds to under `mode`: 'ceil', 'floor' or 'round' (a half away from zero).
function rounded(name, mode, v) {
  const d = decimalOf(number(name, v));
  if (d.sign === 0) return num(0);
  const scale = d.exp - BigInt(d.digits.length);
  if (scale >= 0n) {
    if (d.exp > 100000n) return num(v.text);
    return num(plainText(d.sign, d.digits, d.exp));
  }
  const divisor = 10n ** (-scale);
  const digits = BigInt(d.digits);
  let q = digits / divisor;
  const r = digits % divisor;
  if (r !== 0n) {
    if (mode === 'ceil' && d.sign > 0) q += 1n;
    else if (mode === 'floor' && d.sign < 0) q += 1n;
    else if (mode === 'round' && r * 2n >= divisor) q += 1n;
  }
  return num(BigInt(d.sign) * q);
}

defineBuiltin('abs', { fn: abs });
defineBuiltin('ceil', { fn: ([v]) => rounded('ceil', 'ceil', v) });
defineBuiltin('floor', { fn: ([v]) => rounded('floor', 'floor', v) });
defineBuiltin('round', { fn: ([v]) => rounded('round', 'round', v) });
