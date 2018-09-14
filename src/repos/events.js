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

module.exports = { create, get };
