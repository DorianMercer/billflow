'use strict';
const { Store } = require('../src/store');
const invoices = require('../src/repos/invoices');
const { RETRY_DAYS, scheduleRetry } = require('../src/services/dunning');

const store = new Store();
const inv = invoices.create(store, { customer_id: 1, subscription_id: null, number: 'INV-9', status: 'open', currency: 'usd', subtotal_cents: 1000, tax_cents: 0, discount_cents: 0, total_cents: 1000 });
for (let i = 0; i < RETRY_DAYS.length; i++) {
  const d = scheduleRetry(store, inv.id);
  check(d.outcome === 'pending' && d.next_retry_at, 'retry ' + (i + 1) + ' scheduled');
}
check(invoices.get(store, inv.id).status === 'past_due', 'invoice past_due during retries');
const last = scheduleRetry(store, inv.id);
check(last.outcome === 'exhausted', 'retries exhausted');
check(invoices.get(store, inv.id).status === 'uncollectible', 'invoice marked uncollectible');
