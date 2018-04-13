'use strict';

// Repository for `customers`.
function create(store, data) {
  return store.insert('customers', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    currency: data.currency,
    balance_cents: data.balance_cents,
    tax_exempt: data.tax_exempt,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('customers', id);
}

function list(store) {
  return store.all('customers');
}

function findByEmail(store, email) {
  return store.findOne('customers', (c) => c.email === email);
}

function byOrg(store, orgId) {
  return store.find('customers', (c) => c.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('customers', id, patch);
}

function remove(store, id) {
  return store.remove('customers', id);
}

module.exports = { create, get, list, findByEmail, byOrg, update, remove };
