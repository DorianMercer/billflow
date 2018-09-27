'use strict';

const tiersRepo = require('../repos/price_tiers');

// Graduated tiered pricing: each tier's unit price applies only to the units
// that fall within that tier (vs. volume pricing where one tier applies to all).
function priceGraduated(store, planId, quantity) {
  const tiers = tiersRepo.byPlan(store, planId);
  let remaining = quantity;
  let total = 0;
  let last = 0;
  for (const tier of tiers) {
    const cap = tier.up_to == null ? Infinity : tier.up_to;
    const span = Math.max(0, Math.min(remaining, cap - last));
    total += span * tier.unit_amount_cents + tier.flat_amount_cents;
    remaining -= span;
    last = cap;
    if (remaining <= 0) break;
  }
  return total;
}

module.exports = { priceGraduated };
