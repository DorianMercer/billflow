'use strict';

const subscriptions = require('../repos/subscriptions');
const customers = require('../repos/customers');
const { renew } = require('./subscriptions');
const { recordPayment, recordFailure } = require('./payments');
const { scheduleRetry } = require('./dunning');
const { emit } = require('./webhooks');
const { now } = require('../clock');

// The nightly billing run: renew every subscription whose period has ended,
// attempt payment, and kick off dunning on failure. Returns a run summary.
function runBilling(store, charge) {
  const t = now().getTime();
  const summary = { renewed: 0, paid: 0, failed: 0 };
  for (const sub of subscriptions.active(store)) {
    if (new Date(sub.current_period_end).getTime() > t) continue;
    const customer = customers.get(store, sub.customer_id);
    const invoice = renew(store, customer, sub.id);
    summary.renewed += 1;
    const ok = charge ? charge(customer, invoice) : true;
    if (ok) {
      recordPayment(store, invoice.id, invoice.total_cents, 'card');
      emit(store, customer.org_id, 'invoice.paid', { invoice: invoice.number });
      summary.paid += 1;
    } else {
      recordFailure(store, invoice.id, 'card_declined');
      scheduleRetry(store, invoice.id);
      emit(store, customer.org_id, 'invoice.payment_failed', { invoice: invoice.number });
      summary.failed += 1;
    }
  }
  return summary;
}

module.exports = { runBilling };
