import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const S = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the nth term of an arithmetic sequence", () => {
  close(S.arithmeticNth(3, 4, 10), 39, 1e-12, "3, 7, 11, ... the tenth term");
  close(S.arithmeticNth(3, 4, 1), 3, 1e-12, "the first term");
  close(S.arithmeticNth(10, -2, 5), 2, 1e-12, "a falling sequence");
  assert.throws(() => S.arithmeticNth(3, 4, 0), /من 1 وطالع/);
  assert.throws(() => S.arithmeticNth(3, 4, 2.5), /عدد صحيح/);
});

test("the sum of an arithmetic sequence", () => {
  close(S.arithmeticSum(1, 1, 100), 5050, 1e-9, "one to a hundred");
  close(S.arithmeticSum(3, 4, 10), 210, 1e-12, "3 to 39 in tens");
  close(S.arithmeticSum(5, 0, 7), 35, 1e-12, "a constant sequence");
});

test("the common difference from two terms, and where a value sits", () => {
  const t = S.arithmeticFromTerms(7, 11);
  assert.equal(t.a1, 7);
  assert.equal(t.d, 4);
  assert.equal(S.arithmeticWhichTerm(3, 4, 39), 10, "39 is the tenth term of 3, 7, 11");
  assert.equal(S.arithmeticWhichTerm(3, 4, 40), null, "40 never appears");
  assert.throws(() => S.arithmeticWhichTerm(3, 0, 5), /الفرق صفر/);
});

test("the nth term and the sum of a geometric sequence", () => {
  close(S.geometricNth(2, 3, 5), 162, 1e-12, "2, 6, 18, ... the fifth term");
  close(S.geometricSum(2, 3, 5), 242, 1e-12, "and the sum of the first five");
  close(S.geometricSum(5, 1, 10), 50, 1e-12, "a ratio of one is just adding");
  close(S.geometricNth(1, 0.5, 4), 0.125, 1e-12, "a halving sequence");
});

test("the infinite sum only exists when the ratio is smaller than one", () => {
  close(S.infiniteSum(1, 0.5), 2, 1e-12, "one half plus a quarter and so on");
  close(S.infiniteSum(8, 0.25), 8 / 0.75, 1e-12, "a quarter ratio");
  assert.throws(() => S.infiniteSum(1, 2), /أصغر من 1/);
  assert.throws(() => S.infiniteSum(1, -1), /أصغر من 1/);
});

test("which term a geometric value is", () => {
  assert.equal(S.geometricWhichTerm(2, 3, 162), 5, "162 is the fifth term of 2, 6, 18");
  assert.equal(S.geometricWhichTerm(2, 3, 163), null, "163 never appears");
  assert.throws(() => S.geometricWhichTerm(2, 1, 8), /النسبة واحد/);
});

test("the arithmetic and geometric means", () => {
  close(S.arithmeticMean(4, 10), 7, 1e-12, "halfway between");
  close(S.geometricMean(4, 9), 6, 1e-12, "the square root of the product");
  assert.throws(() => S.geometricMean(-4, 9), /أكبر من صفر/);
});

test("the first terms the page prints", () => {
  assert.deepEqual(S.firstTerms('arithmetic', 3, 4, 5), [3, 7, 11, 15, 19]);
  assert.deepEqual(S.firstTerms('geometric', 2, 3, 4), [2, 6, 18, 54]);
  assert.equal(S.firstTerms('arithmetic', 1, 1, 100).length, 30, "never more than thirty terms");
});

test("nonsense input is refused, not guessed", () => {
  assert.throws(() => S.arithmeticNth("abc", 1, 5), /مش رقم/);
  assert.throws(() => S.arithmeticSum(1, 1, -3), /من 1 وطالع/);
});