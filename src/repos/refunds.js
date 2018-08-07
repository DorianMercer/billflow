'use strict';

// Repository for `refunds`.
function create(store, data) {
  return store.insert('refunds', {
    payment_id: data.payment_id,
    amount_cents: data.amount_cents,
    reason: data.reason,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('refunds', id);
}

function list(store) {
  return store.all('refunds');
}

function byPayment(store, paymentId) {
  return store.find('refunds', (r) => r.payment_id === paymentId);
}

module.exports = { create, get, list, byPayment };
