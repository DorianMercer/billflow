'use strict';

// Repository for `credit_notes`.
function create(store, data) {
  return store.insert('credit_notes', {
    invoice_id: data.invoice_id,
    amount_cents: data.amount_cents,
    reason: data.reason,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('credit_notes', id);
}

function list(store) {
  return store.all('credit_notes');
}

function byInvoice(store, invoiceId) {
  return store.find('credit_notes', (c) => c.invoice_id === invoiceId);
}

function update(store, id, patch) {
  return store.update('credit_notes', id, patch);
}

function remove(store, id) {
  return store.remove('credit_notes', id);
}

module.exports = { create, get, list, byInvoice, update, remove };
