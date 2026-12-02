import assert from "node:assert/strict";
import test from "node:test";
import { getActiveCheckouts } from "../src/lib/commerce.ts";

const approved = { provider: "stripe", url: "https://example.com/checkout", verified: true };
const physical = { format: "physical-cd", availability: "available", checkoutDestinations: [approved] };

test("commercial availability alone cannot enable checkout", () => {
  assert.deepEqual(getActiveCheckouts({ ...physical, checkoutDestinations: [] }), []);
  assert.deepEqual(getActiveCheckouts({ ...physical, checkoutDestinations: [{ ...approved, verified: false }] }), []);
});
test("nonavailable offers never expose checkout", () => {
  for (const availability of ["coming-soon", "sold-out", "unavailable"]) {
    assert.deepEqual(getActiveCheckouts({ ...physical, availability }), []);
  }
});
test("digital checkout requires independently approved delivery readiness", () => {
  for (const format of ["digital-album", "digital-track"]) {
    assert.deepEqual(getActiveCheckouts({ ...physical, format, deliveryReady: false }), []);
    assert.deepEqual(getActiveCheckouts({ ...physical, format, deliveryReady: true }), [approved]);
  }
});
test("unusable and unsafe checkout destinations are rejected", () => {
  for (const url of ["", "/checkout", "http://example.com", "javascript:alert(1)", "https://user:secret@example.com"]) {
    assert.deepEqual(getActiveCheckouts({ ...physical, checkoutDestinations: [{ ...approved, url }] }), []);
  }
});
test("verified card and PayPal destinations can coexist", () => {
  const destinations = [approved, { ...approved, provider: "paypal" }];
  assert.deepEqual(getActiveCheckouts({ ...physical, checkoutDestinations: destinations }), destinations);
});
