'use strict';

const invoices = require('../repos/invoices');
const payments = require('../repos/payments');
const ledger = require('../repos/ledger_entries');

// Record a payment against an open invoice; mark it paid once fully covered and
// post the matching ledger entries (double-entry: AR credit, cash debit).
function recordPayment(store, invoiceId, amountCents, method) {
  const inv = invoices.get(store, invoiceId);
  if (!inv) throw new Error('unknown invoice');
  if (inv.status !== 'open' && inv.status !== 'past_due') {
    throw new Error('invoice is not payable: ' + inv.status);
  }
  const payment = payments.create(store, {
    invoice_id: invoiceId,
    amount_cents: amountCents,
    status: 'succeeded',
    method: method || 'card',
    failure_code: null,
  });
  const paid = (inv.amount_paid_cents || 0) + amountCents;
  const status = paid >= inv.total_cents ? 'paid' : inv.status;
  invoices.update(store, invoiceId, { amount_paid_cents: paid, status });
  ledger.create(store, { account: 'cash', invoice_id: invoiceId, debit_cents: amountCents, credit_cents: 0, memo: 'payment' });
  ledger.create(store, { account: 'accounts_receivable', invoice_id: invoiceId, debit_cents: 0, credit_cents: amountCents, memo: 'payment' });
  return payment;
}

function recordFailure(store, invoiceId, code) {
  const inv = invoices.get(store, invoiceId);
  if (!inv) throw new Error('unknown invoice');
  return payments.create(store, {
    invoice_id: invoiceId,
    amount_cents: inv.total_cents - inv.amount_paid_cents,
    status: 'failed',
    method: 'card',
    failure_code: code || 'card_declined',
  });
}

module.exports = { recordPayment, recordFailure };
