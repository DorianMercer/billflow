'use strict';

// Repository for `tax_rates`.
function create(store, data) {
  return store.insert('tax_rates', {
    org_id: data.org_id,
    region: data.region,
    percentage: data.percentage,
    inclusive: data.inclusive,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('tax_rates', id);
}

function list(store) {
  return store.all('tax_rates');
}

function byRegion(store, region) {
  return store.findOne('tax_rates', (t) => t.region === region);
}

function update(store, id, patch) {
  return store.update('tax_rates', id, patch);
}

function remove(store, id) {
  return store.remove('tax_rates', id);
}

module.exports = { create, get, list, byRegion, update, remove };
