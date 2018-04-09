'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/api_keys');

const store = new Store();
const row = repo.create(store, { org_id: 1, prefix: 'sample', hash: 'sample', scopes: [] });
check(repo.get(store, row.id).id === row.id, 'api_keys create/get');
check(repo.list(store).length === 1, 'api_keys list');
