// L021-not: Negation, `not expr` (DESIGN.md "Leaves"). The literal holds exactly when the expression it
// negates does not: when that expression is undefined, and when every value it takes is `false`. A value
// other than `false` — `0`, `""`, `null`, an empty collection — is a value the expression holds with, so
// the negation is undefined there, as OPA v1.23.0's negation-as-failure decides it.
//
// The negated expression is read as any body expression is: a term, a call, or a term joined to another by
// `=` or `:=` (the `locals` stage refuses an assignment under `not`, as OPA does). It is evaluated in the
// environment the literal stands in, so variables bound around it are seen; bindings it would make do not
// escape, because the literal answers with the environment it was given. Only the first way the expression
// can hold is asked for: one holding value settles the negation, and the rest is never evaluated. An error
// the expression raises — a strict builtin error, a rule conflict — is the query's error still, and passes
// through untouched; a builtin error that is not strict leaves the expression undefined, so the negation
// holds with the error set aside as the evaluation core records it.
//
// The evaluation core answers a negated literal in a reduced way until this leaf lands (a negated call or
// `false` never holds there), so this module's evaluator stands in front of it through the core's intercept.

import { evalLiteral, intercept } from '../core/eval.js';
import { defineNode, defineSyntax, syntaxOf } from '../core/registry.js';
import { ASSIGN, UNIFY } from '../core/syntax.js';
import { makeBuiltinRef, tryCommaIn } from '../parser/expr.js';

// The literal after `not`: the expression, marked negated. `start` is the `not` token, already consumed.
function parseNot(p, start) {
  // A standalone `not { … }` / `not (…)` is the logic-ops leaf's explicit-body form, registered under the
  // `logic` table for this literal to hand over; it reads a plain set or grouped term itself when the
  // explicit-body form is not enabled by the module's imports.
  if (p.at('{') || p.at('(')) {
    const logicNot = syntaxOf('logic', 'not');
    if (logicNot !== undefined) return logicNot(p, null, start);
  }
  let term = tryCommaIn(p, p.parseTerm());
  if (p.at('=') || p.at(':=')) {
    const op = p.next();
    const args = [term, p.parseTerm()];
    const fn = makeBuiltinRef(op.value === ':=' ? ASSIGN : UNIFY);
    term = { kind: 'Call', text: p.text(start), fn, args, target: null, infix: op.value };
  }
  return { kind: 'Expr', text: p.text(start), term, negated: true, with: [] };
}

// The envs under which a negated literal holds: its own environment, once, when the expression under it
// holds in no way; no env when it holds in any way.
function* evalNot(literal, env) {
  const inner = { ...literal, negated: false };
  const ways = evalLiteral(inner, env)[Symbol.iterator]();
  const first = ways.next();
  ways.return?.();
  if (first.done) yield env;
}

defineSyntax('literal', 'not', parseNot);
defineNode('Not', evalNot);
intercept('literal', 'Not', (literal, env) => evalNot(literal, env));
