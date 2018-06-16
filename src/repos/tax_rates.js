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

module.exports = { create, get };
