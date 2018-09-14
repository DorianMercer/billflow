'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/webhook_deliveries');

const store = new Store();
const row = repo.create(store, { endpoint_id: 1, event_type: 'sample', payload: { ok: true }, status_code: 2 });
check(repo.get(store, row.id).id === row.id, 'webhook_deliveries create/get');
check(repo.list(store).length === 1, 'webhook_deliveries list');
