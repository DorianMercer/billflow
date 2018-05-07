'use strict';

// Repository for `price_tiers`.
function create(store, data) {
  return store.insert('price_tiers', {
    plan_id: data.plan_id,
    up_to: data.up_to,
    unit_amount_cents: data.unit_amount_cents,
    flat_amount_cents: data.flat_amount_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('price_tiers', id);
}

module.exports = { create, get };
