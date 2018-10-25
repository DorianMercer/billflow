'use strict';

// Demo fixtures: one org, a customer, a product/plan and a subscription.
const { Store } = require('../src/store');
const orgs = require('../src/repos/organizations');
const customers = require('../src/repos/customers');
const products = require('../src/repos/products');
const plans = require('../src/repos/plans');
const { createSubscription } = require('../src/services/subscriptions');

function seed(store) {
  store = store || new Store();
  const org = orgs.create(store, { name: 'Acme Inc', slug: 'acme', plan_tier: 'growth' });
  const customer = customers.create(store, { org_id: org.id, name: 'Beta LLC', email: 'ops@beta.test', currency: 'usd', balance_cents: 0, tax_exempt: false });
  const product = products.create(store, { org_id: org.id, name: 'Platform', code: 'platform', active: true });
  const plan = plans.create(store, { product_id: product.id, nickname: 'Scale Monthly', amount_cents: 9900, currency: 'usd', interval: 'month', interval_count: 1, usage_type: 'licensed', trial_days: 14 });
  createSubscription(store, customer, plan.id, 5);
  return { store, org, customer, plan };
}

module.exports = { seed };
if (require.main === module) {
  seed();
  console.log('seeded in-memory demo data');
}
