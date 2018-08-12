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

module.exports = { create, get, list };
