'use strict';

// Repository for `payment_methods`.
function create(store, data) {
  return store.insert('payment_methods', {
    customer_id: data.customer_id,
    brand: data.brand,
    last4: data.last4,
    exp_month: data.exp_month,
    exp_year: data.exp_year,
    is_default: data.is_default,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('payment_methods', id);
}

function list(store) {
  return store.all('payment_methods');
}

function byCustomer(store, customerId) {
  return store.find('payment_methods', (m) => m.customer_id === customerId);
}

function update(store, id, patch) {
  return store.update('payment_methods', id, patch);
}

function remove(store, id) {
  return store.remove('payment_methods', id);
}

module.exports = { create, get, list, byCustomer, update, remove };
