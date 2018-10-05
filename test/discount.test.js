'use strict';
const { Store } = require('../src/store');
const coupons = require('../src/repos/coupons');
const { discountFor, redeem } = require('../src/services/discount');

const store = new Store();
const pct = coupons.create(store, { org_id: 1, code: 'SAVE20', percent_off: 20, amount_off_cents: null, duration: 'once', max_redemptions: 1, times_redeemed: 0 });
check(discountFor(pct, 1000) === 200, 'percent discount');
check(redeem(store, 'SAVE20', 1000) === 200, 'redeem applies discount');
check(coupons.byCode(store, 'SAVE20').times_redeemed === 1, 'redemption counted');
try { redeem(store, 'SAVE20', 1000); check(false, 'over-redeem should fail'); } catch (e) { /* ok */ }
