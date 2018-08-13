'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/credit_notes');

const store = new Store();
const row = repo.create(store, { invoice_id: 1, amount_cents: 1000, reason: 'sample' });
check(repo.get(store, row.id).id === row.id, 'credit_notes create/get');
check(repo.list(store).length === 1, 'credit_notes list');
