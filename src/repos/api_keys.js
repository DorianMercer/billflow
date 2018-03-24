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

module.exports = { create, get, list };
