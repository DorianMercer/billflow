'use strict';

// Repository for `organizations`.
function create(store, data) {
  return store.insert('organizations', {
    name: data.name,
    slug: data.slug,
    plan_tier: data.plan_tier,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('organizations', id);
}

function list(store) {
  return store.all('organizations');
}

function findBySlug(store, slug) {
  return store.findOne('organizations', (o) => o.slug === slug);
}

function update(store, id, patch) {
  return store.update('organizations', id, patch);
}

function remove(store, id) {
  return store.remove('organizations', id);
}

module.exports = { create, get, list, findBySlug, update, remove };
