'use strict';

const { addMonths } = require('../clock');

// Proration: when a plan changes mid-cycle, credit the unused time on the old
// price and charge the used time on the new one, by day fraction of the period.
function periodFraction(periodStart, periodEnd, at) {
  const start = new Date(periodStart).getTime();
  const end = new Date(periodEnd).getTime();
  const t = new Date(at).getTime();
  if (t <= start) return 1;
  if (t >= end) return 0;
  return (end - t) / (end - start);
}

function prorate(amountCents, periodStart, periodEnd, at) {
  return Math.round(amountCents * periodFraction(periodStart, periodEnd, at));
}

function nextPeriodEnd(start, interval, count) {
  if (interval === 'year') return addMonths(start, 12 * count);
  if (interval === 'week') {
    const d = new Date(start);
    d.setUTCDate(d.getUTCDate() + 7 * count);
    return d;
  }
  return addMonths(start, count);
}

module.exports = { periodFraction, prorate, nextPeriodEnd };
