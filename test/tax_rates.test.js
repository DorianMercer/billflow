'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/tax_rates');

const store = new Store();
const row = repo.create(store, { org_id: 1, region: 'sample', percentage: '8.50', inclusive: true });
check(repo.get(store, row.id).id === row.id, 'tax_rates create/get');
check(repo.list(store).length === 1, 'tax_rates list');
