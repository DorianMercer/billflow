'use strict';

const taxRates = require('../repos/tax_rates');

// Compute tax on a taxable base. Inclusive rates back the tax out of the base;
// exclusive rates add it on top. Tax-exempt customers are zero-rated.
function computeTax(store, region, baseCents, exempt) {
  if (exempt) return 0;
  const rate = taxRates.byRegion(store, region);
  if (!rate) return 0;
  const pct = Number(rate.percentage) / 100;
  if (rate.inclusive) {
    return Math.round(baseCents - baseCents / (1 + pct));
  }
  return Math.round(baseCents * pct);
}

module.exports = { computeTax };
