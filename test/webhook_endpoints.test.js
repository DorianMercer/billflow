'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/webhook_endpoints');

const store = new Store();
const row = repo.create(store, { org_id: 1, url: 'sample', secret: 'sample', events: [], active: true });
check(repo.get(store, row.id).id === row.id, 'webhook_endpoints create/get');
check(repo.list(store).length === 1, 'webhook_endpoints list');
