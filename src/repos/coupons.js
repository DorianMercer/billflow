'use strict';

// Repository for `coupons`.
function create(store, data) {
  return store.insert('coupons', {
    org_id: data.org_id,
    code: data.code,
    percent_off: data.percent_off,
    amount_off_cents: data.amount_off_cents,
    duration: data.duration,
    max_redemptions: data.max_redemptions,
    times_redeemed: data.times_redeemed,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('coupons', id);
}

function list(store) {
  return store.all('coupons');
}

function byCode(store, code) {
  return store.findOne('coupons', (c) => c.code === code);
}

function update(store, id, patch) {
  return store.update('coupons', id, patch);
}

function remove(store, id) {
  return store.remove('coupons', id);
}

module.exports = { create, get, list, byCode, update, remove };
