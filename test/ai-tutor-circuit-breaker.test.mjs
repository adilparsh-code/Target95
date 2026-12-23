import test from "node:test";
import assert from "node:assert/strict";
import { createCircuitBreaker } from "../src/lib/aiTutorCircuitBreaker.mjs";

function setup() {
  let t = 0;
  const breaker = createCircuitBreaker({ threshold: 3, cooldownMs: 1000, now: () => t });
  return { breaker, advance: (ms) => { t += ms; } };
}

test("stays closed below the failure threshold", () => {
  const { breaker } = setup();
  breaker.recordFailure();
  breaker.recordFailure();
  assert.equal(breaker.isOpen(), false);
});

test("opens after consecutive failures and closes after cooldown", () => {
  const { breaker, advance } = setup();
  for (let i = 0; i < 3; i += 1) breaker.recordFailure();
  assert.equal(breaker.isOpen(), true);
  advance(999);
  assert.equal(breaker.isOpen(), true);
  advance(1);
  assert.equal(breaker.isOpen(), false);
});

test("a success resets the failure count", () => {
  const { breaker } = setup();
  breaker.recordFailure();
  breaker.recordFailure();
  breaker.recordSuccess();
  breaker.recordFailure();
  breaker.recordFailure();
  assert.equal(breaker.isOpen(), false);
});

test("a failed probe after cooldown re-opens immediately", () => {
  const { breaker, advance } = setup();
  for (let i = 0; i < 3; i += 1) breaker.recordFailure();
  advance(1000);
  assert.equal(breaker.isOpen(), false);
  breaker.recordFailure();
  assert.equal(breaker.isOpen(), true);
});
