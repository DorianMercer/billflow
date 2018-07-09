'use strict';

// Repository for `invoice_lines`.
function create(store, data) {
  return store.insert('invoice_lines', {
    invoice_id: data.invoice_id,
    description: data.description,
    quantity: data.quantity,
    unit_amount_cents: data.unit_amount_cents,
    amount_cents: data.amount_cents,
    proration: data.proration,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('invoice_lines', id);
}

function list(store) {
  return store.all('invoice_lines');
}

function byInvoice(store, invoiceId) {
  return store.find('invoice_lines', (l) => l.invoice_id === invoiceId);
}

function update(store, id, patch) {
  return store.update('invoice_lines', id, patch);
}

function remove(store, id) {
  return store.remove('invoice_lines', id);
}

module.exports = { create, get, list, byInvoice, update, remove };
