'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/dunning_attempts');

const store = new Store();
const row = repo.create(store, { invoice_id: 1, attempt: 2, next_retry_at: 'sample', outcome: 'sample' });
check(repo.get(store, row.id).id === row.id, 'dunning_attempts create/get');
check(repo.list(store).length === 1, 'dunning_attempts list');
