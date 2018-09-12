'use strict';

// Repository for `webhook_deliveries`.
function create(store, data) {
  return store.insert('webhook_deliveries', {
    endpoint_id: data.endpoint_id,
    event_type: data.event_type,
    payload: data.payload,
    status_code: data.status_code,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('webhook_deliveries', id);
}

function list(store) {
  return store.all('webhook_deliveries');
}

function byEndpoint(store, endpointId) {
  return store.find('webhook_deliveries', (d) => d.endpoint_id === endpointId);
}

function update(store, id, patch) {
  return store.update('webhook_deliveries', id, patch);
}

function remove(store, id) {
  return store.remove('webhook_deliveries', id);
}

module.exports = { create, get, list, byEndpoint, update, remove };
