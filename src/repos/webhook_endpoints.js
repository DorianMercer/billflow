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

function byOrg(store, orgId) {
  return store.find('webhook_endpoints', (w) => w.org_id === orgId && w.active);
}

function update(store, id, patch) {
  return store.update('webhook_endpoints', id, patch);
}

function remove(store, id) {
  return store.remove('webhook_endpoints', id);
}

module.exports = { create, get, list, byOrg, update, remove };
