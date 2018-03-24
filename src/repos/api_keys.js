'use strict';

// Repository for `api_keys`.
function create(store, data) {
  return store.insert('api_keys', {
    org_id: data.org_id,
    prefix: data.prefix,
    hash: data.hash,
    scopes: data.scopes,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('api_keys', id);
}

function list(store) {
  return store.all('api_keys');
}

function byPrefix(store, prefix) {
  return store.findOne('api_keys', (k) => k.prefix === prefix && !k.revoked_at);
}

function update(store, id, patch) {
  return store.update('api_keys', id, patch);
}

function remove(store, id) {
  return store.remove('api_keys', id);
}

module.exports = { create, get, list, byPrefix, update, remove };
