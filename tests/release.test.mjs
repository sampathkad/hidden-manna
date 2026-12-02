import assert from "node:assert/strict";
import test from "node:test";
import { albumRelease, getReleaseState } from "../src/lib/release.ts";

const target = Date.parse(albumRelease.countdownTarget);
test("Chicago calendar boundary resolves to October 9 at 05:00 UTC", () => {
  assert.equal(new Date(target).toISOString(), "2026-10-09T05:00:00.000Z");
});
test("countdown decomposes elapsed time correctly", () => {
  assert.deepEqual(getReleaseState(target - 90061000, target), { released: false, days: 1, hours: 1, minutes: 1, seconds: 1 });
});
test("last fractional second never shows an expired zero countdown", () => {
  assert.deepEqual(getReleaseState(target - 1, target), { released: false, days: 0, hours: 0, minutes: 0, seconds: 1 });
});
test("release boundary and later dates switch to released", () => {
  for (const now of [target, target + 1, target + 86400000]) assert.deepEqual(getReleaseState(now, target), { released: true });
});
test("invalid timestamps are rejected", () => {
  assert.throws(() => getReleaseState(NaN, target));
});
