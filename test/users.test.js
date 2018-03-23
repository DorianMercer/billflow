'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/users');

const store = new Store();
const row = repo.create(store, { org_id: 1, email: 'sample', name: 'sample', role: 'sample' });
check(repo.get(store, row.id).id === row.id, 'users create/get');
check(repo.list(store).length === 1, 'users list');
