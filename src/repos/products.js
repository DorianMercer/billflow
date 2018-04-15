'use strict';

// Repository for `products`.
function create(store, data) {
  return store.insert('products', {
    org_id: data.org_id,
    name: data.name,
    code: data.code,
    active: data.active,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('products', id);
}

function list(store) {
  return store.all('products');
}

function byCode(store, code) {
  return store.findOne('products', (p) => p.code === code);
}

function update(store, id, patch) {
  return store.update('products', id, patch);
}

function remove(store, id) {
  return store.remove('products', id);
}

module.exports = { create, get, list, byCode, update, remove };
