'use strict';

// Money is integer minor units (cents) everywhere to avoid float drift.
function cents(amount) {
  return Math.round(amount * 100);
}

function fromCents(c) {
  return c / 100;
}

function sum(values) {
  return values.reduce((a, b) => a + b, 0);
}

function allocate(total, weights) {
  // Largest-remainder allocation so split amounts always sum back to `total`.
  const wsum = weights.reduce((a, b) => a + b, 0) || 1;
  const raw = weights.map((w) => (total * w) / wsum);
  const floored = raw.map((x) => Math.floor(x));
  let remainder = total - floored.reduce((a, b) => a + b, 0);
  const order = raw
    .map((x, i) => [x - Math.floor(x), i])
    .sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < order.length && remainder > 0; k++) {
    floored[order[k][1]] += 1;
    remainder -= 1;
  }
  return floored;
}

module.exports = { cents, fromCents, sum, allocate };
