'use strict';

const invoices = require('../repos/invoices');
const dunning = require('../repos/dunning_attempts');
const { now, iso, addDays } = require('../clock');

// Smart retry schedule with capped exponential backoff (days): 1, 3, 5, 7.
const RETRY_DAYS = [1, 3, 5, 7];

function scheduleRetry(store, invoiceId) {
  const inv = invoices.get(store, invoiceId);
  if (!inv) throw new Error('unknown invoice');
  const prior = dunning.byInvoice(store, invoiceId).length;
  if (prior >= RETRY_DAYS.length) {
    invoices.update(store, invoiceId, { status: 'uncollectible' });
    return dunning.create(store, { invoice_id: invoiceId, attempt: prior + 1, next_retry_at: null, outcome: 'exhausted' });
  }
  invoices.update(store, invoiceId, { status: 'past_due' });
  return dunning.create(store, {
    invoice_id: invoiceId,
    attempt: prior + 1,
    next_retry_at: iso(addDays(now(), RETRY_DAYS[prior])),
    outcome: 'pending',
  });
}

function dueRetries(store) {
  const t = now().getTime();
  return dunning.list(store).filter(
    (d) => d.outcome === 'pending' && d.next_retry_at && new Date(d.next_retry_at).getTime() <= t
  );
}

module.exports = { RETRY_DAYS, scheduleRetry, dueRetries };
