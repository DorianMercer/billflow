'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/plans');

const store = new Store();
const row = repo.create(store, { product_id: 1, nickname: 'sample', amount_cents: 1000, currency: 'sample', interval: 'sample', interval_count: 2, usage_type: 'sample', trial_days: 2 });
check(repo.get(store, row.id).id === row.id, 'plans create/get');
check(repo.list(store).length === 1, 'plans list');
