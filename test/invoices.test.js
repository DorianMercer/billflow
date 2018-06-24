'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/invoices');

const store = new Store();
const row = repo.create(store, { customer_id: 1, subscription_id: 1, number: 'sample', status: 'sample', currency: 'sample', subtotal_cents: 1000, tax_cents: 1000, discount_cents: 1000, total_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'invoices create/get');
check(repo.list(store).length === 1, 'invoices list');
