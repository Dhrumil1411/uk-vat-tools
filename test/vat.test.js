import { test } from "node:test";
import assert from "node:assert/strict";
import { addVat, removeVat, vatAmount, vatDeadline } from "../src/index.js";

test("addVat standard rate", () => assert.equal(addVat(100), 120));
test("removeVat standard rate", () => assert.equal(removeVat(120), 100));
test("vatAmount", () => assert.equal(vatAmount(120), 20));
test("reduced rate", () => assert.equal(addVat(100, 5), 105));
test("rounding", () => assert.equal(removeVat(99.99), 83.33));
test("deadline: 30 Sep period ends -> 6 Nov", () =>
  assert.equal(vatDeadline("2026-09-30").toISOString().slice(0, 10), "2026-11-06"));
test("deadline: 31 Dec period ends -> 7 Feb", () =>
  assert.equal(vatDeadline("2026-12-31").toISOString().slice(0, 10), "2027-02-07"));
test("rejects negative amounts", () => assert.throws(() => addVat(-1), TypeError));
