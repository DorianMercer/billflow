'use strict';

const usage = require('../repos/usage_records');
const { priceGraduated } = require('./pricing');

// Aggregate metered usage for an item over the period and price it by tiers.
function aggregate(store, itemId) {
  return usage.byItem(store, itemId).reduce((a, u) => a + u.quantity, 0);
}

function priceUsage(store, planId, itemId) {
  return priceGraduated(store, planId, aggregate(store, itemId));
}

module.exports = { aggregate, priceUsage };
