'use strict';
const { Store } = require('../src/store');
const { setNow } = require('../src/clock');
const customers = require('../src/repos/customers');
const products = require('../src/repos/products');
const plans = require('../src/repos/plans');
const { createSubscription } = require('../src/services/subscriptions');
const { mrr, arr } = require('../src/services/reporting');

setNow('2018-06-01T00:00:00Z');
const store = new Store();
const c = customers.create(store, { org_id: 1, name: 'Acme', email: 'e@acme.test', currency: 'usd', balance_cents: 0, tax_exempt: false });
const p = products.create(store, { org_id: 1, name: 'SaaS', code: 'saas', active: true });
const plan = plans.create(store, { product_id: p.id, nickname: 'Pro', amount_cents: 4900, currency: 'usd', interval: 'month', interval_count: 1, usage_type: 'licensed', trial_days: 0 });
createSubscription(store, c, plan.id, 3);
check(mrr(store) === 14700, 'MRR sums active subscriptions');
check(arr(store) === 14700 * 12, 'ARR is 12x MRR');
setNow(null);
