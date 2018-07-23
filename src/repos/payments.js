'use strict';

// Repository for `payments`.
function create(store, data) {
  return store.insert('payments', {
    invoice_id: data.invoice_id,
    amount_cents: data.amount_cents,
    status: data.status,
    method: data.method,
    failure_code: data.failure_code,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('payments', id);
}

function list(store) {
  return store.all('payments');
}

function byInvoice(store, invoiceId) {
  return store.find('payments', (p) => p.invoice_id === invoiceId);
}

function update(store, id, patch) {
  return store.update('payments', id, patch);
}

function remove(store, id) {
  return store.remove('payments', id);
}

module.exports = { create, get, list, byInvoice, update, remove };
