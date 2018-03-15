'use strict';

// A single source of time so billing periods and dunning schedules are testable.
let _now = null;

function now() {
  return _now ? new Date(_now) : new Date();
}

function setNow(iso) {
  _now = iso ? new Date(iso) : null;
}

function iso(d) {
  return (d || now()).toISOString();
}

function addDays(date, days) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

function addMonths(date, months) {
  const d = new Date(date);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d;
}

module.exports = { now, setNow, iso, addDays, addMonths };
