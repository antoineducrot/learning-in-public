import assert from "node:assert/strict";
import { test } from "node:test";
import { cents } from "../src/money.ts";

test("cents accepts integers", () => assert.equal(cents(5), 5));
test("cents rejects fractions", () =>
	assert.throws(() => cents(1.5), RangeError));
