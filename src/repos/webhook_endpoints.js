'use strict';

// Repository for `webhook_endpoints`.
function create(store, data) {
  return store.insert('webhook_endpoints', {
    org_id: data.org_id,
    url: data.url,
    secret: data.secret,
    events: data.events,
    active: data.active,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('webhook_endpoints', id);
}

function list(store) {
  return store.all('webhook_endpoints');
}

module.exports = { create, get, list };
