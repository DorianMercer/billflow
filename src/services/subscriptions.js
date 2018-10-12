'use strict';

const subscriptions = require('../repos/subscriptions');
const items = require('../repos/subscription_items');
const plans = require('../repos/plans');
const { draftInvoice, finalize } = require('./invoicing');
const { nextPeriodEnd, prorate } = require('./proration');
const { now, iso, addDays } = require('../clock');

// Create a subscription; start a trial if the plan has trial days, otherwise
// open the first billing period immediately.
function createSubscription(store, customer, planId, quantity) {
  const plan = plans.get(store, planId);
  if (!plan) throw new Error('unknown plan');
  const start = now();
  const trialing = plan.trial_days > 0;
  const periodStart = trialing ? addDays(start, plan.trial_days) : start;
  const periodEnd = nextPeriodEnd(periodStart, plan.interval, plan.interval_count);
  const sub = subscriptions.create(store, {
    customer_id: customer.id,
    status: trialing ? 'trialing' : 'active',
    current_period_start: iso(periodStart),
    current_period_end: iso(periodEnd),
    cancel_at_period_end: false,
  });
  items.create(store, { subscription_id: sub.id, plan_id: planId, quantity: quantity || 1 });
  return sub;
}

// Roll a subscription to its next period, drafting+finalising the renewal invoice.
function renew(store, customer, subscriptionId, opts) {
  const sub = subscriptions.get(store, subscriptionId);
  if (!sub) throw new Error('unknown subscription');
  const specs = items.bySubscription(store, subscriptionId).map((it) => {
    const plan = plans.get(store, it.plan_id);
    return {
      description: plan.nickname + ' x' + it.quantity,
      quantity: it.quantity,
      unit_amount_cents: plan.amount_cents,
      amount_cents: plan.amount_cents * it.quantity,
    };
  });
  const invoice = draftInvoice(store, customer, specs, opts || {});
  finalize(store, invoice.id, 30);
  const start = new Date(sub.current_period_end);
  const firstPlan = plans.get(store, items.bySubscription(store, subscriptionId)[0].plan_id);
  subscriptions.update(store, subscriptionId, {
    status: 'active',
    current_period_start: iso(start),
    current_period_end: iso(nextPeriodEnd(start, firstPlan.interval, firstPlan.interval_count)),
  });
  return invoice;
}

// Change quantity mid-cycle and emit a proration line on the next invoice.
function changeQuantity(store, customer, subscriptionId, itemId, newQty) {
  const sub = subscriptions.get(store, subscriptionId);
  const item = items.get(store, itemId);
  const plan = plans.get(store, item.plan_id);
  const delta = newQty - item.quantity;
  items.update(store, itemId, { quantity: newQty });
  if (delta === 0) return null;
  const amount = prorate(plan.amount_cents * delta, sub.current_period_start, sub.current_period_end, iso(now()));
  return { description: 'Proration: ' + plan.nickname, amount_cents: amount, proration: true };
}

function cancel(store, subscriptionId, atPeriodEnd) {
  const patch = atPeriodEnd
    ? { cancel_at_period_end: true }
    : { status: 'canceled', canceled_at: iso(now()) };
  return subscriptions.update(store, subscriptionId, patch);
}

module.exports = { createSubscription, renew, changeQuantity, cancel };
