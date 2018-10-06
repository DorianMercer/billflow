'use strict';

const invoices = require('../repos/invoices');
const lines = require('../repos/invoice_lines');
const { computeTax } = require('./tax');
const { redeem } = require('./discount');
const { iso, addDays } = require('../clock');

let _counter = 1000;
function nextNumber() {
  _counter += 1;
  return 'INV-' + _counter;
}

// Build a draft invoice from a set of line specs, then apply discount and tax.
function draftInvoice(store, customer, lineSpecs, opts) {
  opts = opts || {};
  const inv = invoices.create(store, {
    customer_id: customer.id,
    subscription_id: opts.subscriptionId || null,
    number: nextNumber(),
    status: 'draft',
    currency: customer.currency,
    subtotal_cents: 0,
    tax_cents: 0,
    discount_cents: 0,
    total_cents: 0,
  });
  let subtotal = 0;
  for (const spec of lineSpecs) {
    const amount = spec.amount_cents != null
      ? spec.amount_cents
      : spec.unit_amount_cents * spec.quantity;
    lines.create(store, {
      invoice_id: inv.id,
      description: spec.description,
      quantity: spec.quantity || 1,
      unit_amount_cents: spec.unit_amount_cents || amount,
      amount_cents: amount,
      proration: !!spec.proration,
    });
    subtotal += amount;
  }
  let discount = 0;
  if (opts.coupon) discount = redeem(store, opts.coupon, subtotal);
  const taxed = Math.max(0, subtotal - discount);
  const tax = computeTax(store, opts.region, taxed, customer.tax_exempt);
  const total = taxed + tax;
  return invoices.update(store, inv.id, {
    subtotal_cents: subtotal,
    discount_cents: discount,
    tax_cents: tax,
    total_cents: total,
  });
}

// Finalise a draft: assign a due date and move it to `open`.
function finalize(store, invoiceId, netDays) {
  const inv = invoices.get(store, invoiceId);
  if (!inv) throw new Error('unknown invoice');
  if (inv.status !== 'draft') throw new Error('invoice already finalised');
  return invoices.update(store, invoiceId, {
    status: 'open',
    due_date: iso(addDays(new Date(), netDays == null ? 30 : netDays)),
  });
}

module.exports = { draftInvoice, finalize, nextNumber };
