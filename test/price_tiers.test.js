'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/price_tiers');

const store = new Store();
const row = repo.create(store, { plan_id: 1, up_to: 2, unit_amount_cents: 1000, flat_amount_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'price_tiers create/get');
check(repo.list(store).length === 1, 'price_tiers list');
