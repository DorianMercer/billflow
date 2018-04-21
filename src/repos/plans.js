'use strict';

// Repository for `plans`.
function create(store, data) {
  return store.insert('plans', {
    product_id: data.product_id,
    nickname: data.nickname,
    amount_cents: data.amount_cents,
    currency: data.currency,
    interval: data.interval,
    interval_count: data.interval_count,
    usage_type: data.usage_type,
    trial_days: data.trial_days,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('plans', id);
}

function list(store) {
  return store.all('plans');
}

function byProduct(store, productId) {
  return store.find('plans', (p) => p.product_id === productId);
}

function update(store, id, patch) {
  return store.update('plans', id, patch);
}

function remove(store, id) {
  return store.remove('plans', id);
}

module.exports = { create, get, list, byProduct, update, remove };
