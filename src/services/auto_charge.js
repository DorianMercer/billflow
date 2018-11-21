'use strict';

// EXPERIMENT: auto-charge a draft the moment it is created. This bypassed the
// finalize-first invariant and double-charged on renewal; reverted.
const { recordPayment } = require('./payments');

function autoCharge(store, invoice) {
  return recordPayment(store, invoice.id, invoice.total_cents, 'card');
}

module.exports = { autoCharge };
