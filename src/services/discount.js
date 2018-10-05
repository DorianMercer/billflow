'use strict';

const coupons = require('../repos/coupons');

// Apply a coupon to a subtotal; percentage and fixed-amount, never below zero.
function discountFor(coupon, subtotalCents) {
  if (!coupon) return 0;
  if (coupon.percent_off) {
    return Math.round((subtotalCents * coupon.percent_off) / 100);
  }
  if (coupon.amount_off_cents) {
    return Math.min(coupon.amount_off_cents, subtotalCents);
  }
  return 0;
}

function redeem(store, code, subtotalCents) {
  const coupon = coupons.byCode(store, code);
  if (!coupon) throw new Error('unknown coupon: ' + code);
  if (coupon.max_redemptions != null && coupon.times_redeemed >= coupon.max_redemptions) {
    throw new Error('coupon fully redeemed: ' + code);
  }
  const amount = discountFor(coupon, subtotalCents);
  coupons.update(store, coupon.id, { times_redeemed: coupon.times_redeemed + 1 });
  return amount;
}

module.exports = { discountFor, redeem };
