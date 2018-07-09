'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/invoice_lines');

const store = new Store();
const row = repo.create(store, { invoice_id: 1, description: 'sample', quantity: 2, unit_amount_cents: 1000, amount_cents: 1000, proration: true });
check(repo.get(store, row.id).id === row.id, 'invoice_lines create/get');
check(repo.list(store).length === 1, 'invoice_lines list');
