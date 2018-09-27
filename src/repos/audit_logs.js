'use strict';

// Repository for `audit_logs`.
function create(store, data) {
  return store.insert('audit_logs', {
    org_id: data.org_id,
    actor: data.actor,
    action: data.action,
    target: data.target,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('audit_logs', id);
}

function list(store) {
  return store.all('audit_logs');
}

function byOrg(store, orgId) {
  return store.find('audit_logs', (a) => a.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('audit_logs', id, patch);
}

function remove(store, id) {
  return store.remove('audit_logs', id);
}

module.exports = { create, get, list, byOrg, update, remove };
