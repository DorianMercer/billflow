'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/payments');

const store = new Store();
const row = repo.create(store, { invoice_id: 1, amount_cents: 1000, status: 'sample', method: 'sample', failure_code: 'sample' });
check(repo.get(store, row.id).id === row.id, 'payments create/get');
check(repo.list(store).length === 1, 'payments list');
