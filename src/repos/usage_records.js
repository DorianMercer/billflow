'use strict';

// Repository for `usage_records`.
function create(store, data) {
  return store.insert('usage_records', {
    subscription_item_id: data.subscription_item_id,
    quantity: data.quantity,
    recorded_at: data.recorded_at,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('usage_records', id);
}

function list(store) {
  return store.all('usage_records');
}

function byItem(store, itemId) {
  return store.find('usage_records', (u) => u.subscription_item_id === itemId);
}

function update(store, id, patch) {
  return store.update('usage_records', id, patch);
}

function remove(store, id) {
  return store.remove('usage_records', id);
}

module.exports = { create, get, list, byItem, update, remove };
