'use strict';

// Tiny Prometheus-style counter registry exposed at /metrics.
const counters = {};

function inc(name, by) {
  counters[name] = (counters[name] || 0) + (by || 1);
}

function render() {
  var nl = String.fromCharCode(10);
  return Object.keys(counters)
    .map((k) => '# TYPE ' + k + ' counter' + nl + k + ' ' + counters[k])
    .join(nl) + nl;
}

function reset() {
  for (const k of Object.keys(counters)) delete counters[k];
}

module.exports = { inc, render, reset };
