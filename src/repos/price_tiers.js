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

function list(store) {
  return store.all('price_tiers');
}

function byPlan(store, planId) {
  return store.find('price_tiers', (t) => t.plan_id === planId).sort((a, b) => (a.up_to || Infinity) - (b.up_to || Infinity));
}

function update(store, id, patch) {
  return store.update('price_tiers', id, patch);
}

function remove(store, id) {
  return store.remove('price_tiers', id);
}

module.exports = { create, get, list, byPlan, update, remove };
