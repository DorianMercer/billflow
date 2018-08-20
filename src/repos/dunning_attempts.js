'use strict';

// Repository for `dunning_attempts`.
function create(store, data) {
  return store.insert('dunning_attempts', {
    invoice_id: data.invoice_id,
    attempt: data.attempt,
    next_retry_at: data.next_retry_at,
    outcome: data.outcome,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('dunning_attempts', id);
}

function list(store) {
  return store.all('dunning_attempts');
}

function byInvoice(store, invoiceId) {
  return store.find('dunning_attempts', (d) => d.invoice_id === invoiceId);
}

function update(store, id, patch) {
  return store.update('dunning_attempts', id, patch);
}

function remove(store, id) {
  return store.remove('dunning_attempts', id);
}

module.exports = { create, get, list, byInvoice, update, remove };
