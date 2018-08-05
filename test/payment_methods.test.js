'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/payment_methods');

const store = new Store();
const row = repo.create(store, { customer_id: 1, brand: 'sample', last4: 'sample', exp_month: 2, exp_year: 2, is_default: true });
check(repo.get(store, row.id).id === row.id, 'payment_methods create/get');
check(repo.list(store).length === 1, 'payment_methods list');
