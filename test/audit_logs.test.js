'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/audit_logs');

const store = new Store();
const row = repo.create(store, { org_id: 1, actor: 'sample', action: 'sample', target: 'sample' });
check(repo.get(store, row.id).id === row.id, 'audit_logs create/get');
check(repo.list(store).length === 1, 'audit_logs list');
