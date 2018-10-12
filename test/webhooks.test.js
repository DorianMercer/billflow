'use strict';
const { Store } = require('../src/store');
const endpoints = require('../src/repos/webhook_endpoints');
const deliveries = require('../src/repos/webhook_deliveries');
const { sign, emit } = require('../src/services/webhooks');

const store = new Store();
const ep = endpoints.create(store, { org_id: 1, url: 'https://hook.test', secret: 'whsec', events: ['invoice.paid'], active: true });
const sig = sign('whsec', { a: 1 }, '1520000000');
check(typeof sig === 'string' && sig.length === 64, 'hmac signature produced');
check(sign('whsec', { a: 1 }, '1520000000') === sig, 'signature deterministic');
emit(store, 1, 'invoice.paid', { invoice: 'INV-1' });
emit(store, 1, 'customer.created', { id: 1 });
check(deliveries.byEndpoint(store, ep.id).length === 1, 'only subscribed events delivered');
