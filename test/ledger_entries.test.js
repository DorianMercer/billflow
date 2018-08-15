'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/ledger_entries');

const store = new Store();
const row = repo.create(store, { account: 'sample', invoice_id: 1, debit_cents: 1000, credit_cents: 1000, memo: 'sample' });
check(repo.get(store, row.id).id === row.id, 'ledger_entries create/get');
check(repo.list(store).length === 1, 'ledger_entries list');
