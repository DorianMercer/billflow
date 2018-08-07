'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/refunds');

const store = new Store();
const row = repo.create(store, { payment_id: 1, amount_cents: 1000, reason: 'sample' });
check(repo.get(store, row.id).id === row.id, 'refunds create/get');
check(repo.list(store).length === 1, 'refunds list');
