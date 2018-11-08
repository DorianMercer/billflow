'use strict';
// End-to-end: org -> customer -> plan -> subscription -> billing run -> dunning.
const { Store } = require('../src/store');
const { setNow } = require('../src/clock');
const orgs = require('../src/repos/organizations');
const customers = require('../src/repos/customers');
const products = require('../src/repos/products');
const plans = require('../src/repos/plans');
const invoices = require('../src/repos/invoices');
const dunning = require('../src/repos/dunning_attempts');
const { createSubscription } = require('../src/services/subscriptions');
const { runBilling } = require('../src/services/billing_run');
const { scheduleRetry } = require('../src/services/dunning');

setNow('2018-07-01T00:00:00Z');
const store = new Store();
const org = orgs.create(store, { name: 'Acme Inc', slug: 'acme', plan_tier: 'growth' });
const c = customers.create(store, { org_id: org.id, name: 'Beta LLC', email: 'ops@beta.test', currency: 'usd', balance_cents: 0, tax_exempt: false });
const p = products.create(store, { org_id: org.id, name: 'Platform', code: 'platform', active: true });
const plan = plans.create(store, { product_id: p.id, nickname: 'Scale', amount_cents: 9900, currency: 'usd', interval: 'month', interval_count: 1, usage_type: 'licensed', trial_days: 0 });
const sub = createSubscription(store, c, plan.id, 1);
setNow(new Date(sub.current_period_end).toISOString());
const declined = runBilling(store, function () { return false; });
check(declined.failed === 1, 'declined charge enters dunning');
const open = invoices.byCustomer(store, c.id)[0];
check(dunning.byInvoice(store, open.id).length === 1, 'first dunning attempt logged');
scheduleRetry(store, open.id);
check(dunning.byInvoice(store, open.id).length === 2, 'second dunning attempt logged');
setNow(null);
