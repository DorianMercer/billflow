'use strict';

const subscriptions = require('../repos/subscriptions');
const items = require('../repos/subscription_items');
const plans = require('../repos/plans');
const invoices = require('../repos/invoices');

// Normalise a plan's recurring amount to a monthly figure (MRR contribution).
function monthlyAmount(plan, quantity) {
  let perMonth = plan.amount_cents;
  if (plan.interval === 'year') perMonth = plan.amount_cents / (12 * plan.interval_count);
  else if (plan.interval === 'week') perMonth = (plan.amount_cents * 52) / (12 * plan.interval_count);
  else perMonth = plan.amount_cents / plan.interval_count;
  return Math.round(perMonth * quantity);
}

function mrr(store) {
  let total = 0;
  for (const sub of subscriptions.active(store)) {
    for (const item of items.bySubscription(store, sub.id)) {
      total += monthlyAmount(plans.get(store, item.plan_id), item.quantity);
    }
  }
  return total;
}

function arr(store) {
  return mrr(store) * 12;
}

function outstanding(store) {
  return invoices.open(store).reduce((a, i) => a + (i.total_cents - i.amount_paid_cents), 0);
}

function churnRate(store, canceled, activeStart) {
  if (!activeStart) return 0;
  return Math.round((canceled / activeStart) * 1000) / 1000;
}

module.exports = { monthlyAmount, mrr, arr, outstanding, churnRate };
