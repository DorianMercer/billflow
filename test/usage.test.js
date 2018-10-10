'use strict';
const { Store } = require('../src/store');
const tiers = require('../src/repos/price_tiers');
const usage = require('../src/repos/usage_records');
const { aggregate, priceUsage } = require('../src/services/usage');

const store = new Store();
usage.create(store, { subscription_item_id: 1, quantity: 30, recorded_at: '2018-03-01T00:00:00Z' });
usage.create(store, { subscription_item_id: 1, quantity: 12, recorded_at: '2018-03-02T00:00:00Z' });
check(aggregate(store, 1) === 42, 'usage aggregated');
tiers.create(store, { plan_id: 7, up_to: null, unit_amount_cents: 5, flat_amount_cents: 0 });
check(priceUsage(store, 7, 1) === 210, 'usage priced by tier');
