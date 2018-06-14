'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/usage_records');

const store = new Store();
const row = repo.create(store, { subscription_item_id: 1, quantity: 2, recorded_at: 'sample' });
check(repo.get(store, row.id).id === row.id, 'usage_records create/get');
check(repo.list(store).length === 1, 'usage_records list');
