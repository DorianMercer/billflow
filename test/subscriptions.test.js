'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/subscriptions');

const store = new Store();
const row = repo.create(store, { customer_id: 1, status: 'sample', current_period_start: 'sample', current_period_end: 'sample', cancel_at_period_end: true });
check(repo.get(store, row.id).id === row.id, 'subscriptions create/get');
check(repo.list(store).length === 1, 'subscriptions list');
