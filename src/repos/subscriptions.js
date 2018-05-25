'use strict';

// Repository for `subscriptions`.
function create(store, data) {
  return store.insert('subscriptions', {
    customer_id: data.customer_id,
    status: data.status,
    current_period_start: data.current_period_start,
    current_period_end: data.current_period_end,
    cancel_at_period_end: data.cancel_at_period_end,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('subscriptions', id);
}

function list(store) {
  return store.all('subscriptions');
}

function byCustomer(store, customerId) {
  return store.find('subscriptions', (s) => s.customer_id === customerId);
}

function active(store, _) {
  return store.find('subscriptions', (s) => s.status === 'active' || s.status === 'past_due');
}

function update(store, id, patch) {
  return store.update('subscriptions', id, patch);
}

function remove(store, id) {
  return store.remove('subscriptions', id);
}

module.exports = { create, get, list, byCustomer, active, update, remove };
