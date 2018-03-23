'use strict';

// Repository for `users`.
function create(store, data) {
  return store.insert('users', {
    org_id: data.org_id,
    email: data.email,
    name: data.name,
    role: data.role,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('users', id);
}

function list(store) {
  return store.all('users');
}

function findByEmail(store, email) {
  return store.findOne('users', (u) => u.email === email);
}

function byOrg(store, orgId) {
  return store.find('users', (u) => u.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('users', id, patch);
}

function remove(store, id) {
  return store.remove('users', id);
}

module.exports = { create, get, list, findByEmail, byOrg, update, remove };
