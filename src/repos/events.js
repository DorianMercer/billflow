'use strict';

// Repository for `events`.
function create(store, data) {
  return store.insert('events', {
    org_id: data.org_id,
    type: data.type,
    data: data.data,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('events', id);
}

function list(store) {
  return store.all('events');
}

function byType(store, type) {
  return store.find('events', (e) => e.type === type);
}

function update(store, id, patch) {
  return store.update('events', id, patch);
}

function remove(store, id) {
  return store.remove('events', id);
}

module.exports = { create, get, list, byType, update, remove };
