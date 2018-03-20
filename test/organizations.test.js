'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/organizations');

const store = new Store();
const row = repo.create(store, { name: 'sample', slug: 'sample', plan_tier: 'sample' });
check(repo.get(store, row.id).id === row.id, 'organizations create/get');
check(repo.list(store).length === 1, 'organizations list');
