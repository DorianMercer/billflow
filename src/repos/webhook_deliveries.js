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

module.exports = { create, get, list };
