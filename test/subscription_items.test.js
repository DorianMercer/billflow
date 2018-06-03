'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/subscription_items');

const store = new Store();
const row = repo.create(store, { subscription_id: 1, plan_id: 1, quantity: 2 });
check(repo.get(store, row.id).id === row.id, 'subscription_items create/get');
check(repo.list(store).length === 1, 'subscription_items list');
