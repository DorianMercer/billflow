'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/events');

const store = new Store();
const row = repo.create(store, { org_id: 1, type: 'sample', data: { ok: true } });
check(repo.get(store, row.id).id === row.id, 'events create/get');
check(repo.list(store).length === 1, 'events list');
