'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/coupons');

const store = new Store();
const row = repo.create(store, { org_id: 1, code: 'sample', percent_off: 2, amount_off_cents: 1000, duration: 'sample', max_redemptions: 2, times_redeemed: 'sample' });
check(repo.get(store, row.id).id === row.id, 'coupons create/get');
check(repo.list(store).length === 1, 'coupons list');
