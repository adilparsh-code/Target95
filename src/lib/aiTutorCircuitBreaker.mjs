// Per-instance circuit breaker for the AI provider (issue #170). After
// `threshold` consecutive provider failures the circuit opens for `cooldownMs`,
// so an outage returns fast instead of burning timeouts. State is in memory:
// on serverless it is per warm instance, which is a best-effort guard, not a
// global guarantee (the global daily budget is the hard cost cap).

export function createCircuitBreaker({ threshold = 5, cooldownMs = 30_000, now = () => Date.now() } = {}) {
  let failures = 0;
  let openedAt = null;

  return {
    isOpen() {
      if (openedAt === null) return false;
      if (now() - openedAt >= cooldownMs) {
        // Half-open: allow one probe; a failure re-opens immediately.
        openedAt = null;
        failures = threshold - 1;
        return false;
      }
      return true;
    },
    recordSuccess() {
      failures = 0;
      openedAt = null;
    },
    recordFailure() {
      failures += 1;
      if (failures >= threshold) openedAt = now();
    },
  };
}
