'use strict';
const { Store } = require('../src/store');
const tiers = require('../src/repos/price_tiers');
const { priceGraduated } = require('../src/services/pricing');

const store = new Store();
tiers.create(store, { plan_id: 1, up_to: 10, unit_amount_cents: 100, flat_amount_cents: 0 });
tiers.create(store, { plan_id: 1, up_to: null, unit_amount_cents: 50, flat_amount_cents: 0 });
check(priceGraduated(store, 1, 5) === 500, 'graduated within first tier');
check(priceGraduated(store, 1, 15) === 1000 + 250, 'graduated across tiers');
