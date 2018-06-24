'use strict';

// Repository for `invoices`.
function create(store, data) {
  return store.insert('invoices', {
    customer_id: data.customer_id,
    subscription_id: data.subscription_id,
    number: data.number,
    status: data.status,
    currency: data.currency,
    subtotal_cents: data.subtotal_cents,
    tax_cents: data.tax_cents,
    discount_cents: data.discount_cents,
    total_cents: data.total_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('invoices', id);
}

function list(store) {
  return store.all('invoices');
}

function byCustomer(store, customerId) {
  return store.find('invoices', (i) => i.customer_id === customerId);
}

function open(store, _) {
  return store.find('invoices', (i) => i.status === 'open');
}

function byNumber(store, number) {
  return store.findOne('invoices', (i) => i.number === number);
}

function update(store, id, patch) {
  return store.update('invoices', id, patch);
}

function remove(store, id) {
  return store.remove('invoices', id);
}

module.exports = { create, get, list, byCustomer, open, byNumber, update, remove };
