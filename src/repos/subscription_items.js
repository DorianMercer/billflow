'use strict';

// Repository for `subscription_items`.
function create(store, data) {
  return store.insert('subscription_items', {
    subscription_id: data.subscription_id,
    plan_id: data.plan_id,
    quantity: data.quantity,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('subscription_items', id);
}

function list(store) {
  return store.all('subscription_items');
}

function bySubscription(store, subId) {
  return store.find('subscription_items', (i) => i.subscription_id === subId);
}

function update(store, id, patch) {
  return store.update('subscription_items', id, patch);
}

function remove(store, id) {
  return store.remove('subscription_items', id);
}

module.exports = { create, get, list, bySubscription, update, remove };
