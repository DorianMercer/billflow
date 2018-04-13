'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/customers');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample', currency: 'sample', balance_cents: 1000, tax_exempt: true });
check(repo.get(store, row.id).id === row.id, 'customers create/get');
check(repo.list(store).length === 1, 'customers list');
