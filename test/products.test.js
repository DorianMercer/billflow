'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/products');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', code: 'sample', active: true });
check(repo.get(store, row.id).id === row.id, 'products create/get');
check(repo.list(store).length === 1, 'products list');
