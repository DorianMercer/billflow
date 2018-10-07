'use strict';
const { Store } = require('../src/store');
const customers = require('../src/repos/customers');
const invoices = require('../src/repos/invoices');
const ledger = require('../src/repos/ledger_entries');
const { recordPayment, recordFailure } = require('../src/services/payments');

const store = new Store();
const c = customers.create(store, { org_id: 1, name: 'Acme', email: 'b@acme.test', currency: 'usd', balance_cents: 0, tax_exempt: false });
const inv = invoices.create(store, { customer_id: c.id, subscription_id: null, number: 'INV-1', status: 'open', currency: 'usd', subtotal_cents: 1000, tax_cents: 0, discount_cents: 0, total_cents: 1000 });
recordPayment(store, inv.id, 1000, 'card');
check(invoices.get(store, inv.id).status === 'paid', 'full payment marks invoice paid');
check(ledger.byAccount(store, 'cash').length === 1, 'cash ledger entry posted');
check(ledger.byAccount(store, 'accounts_receivable').length === 1, 'AR ledger entry posted');
const inv2 = invoices.create(store, { customer_id: c.id, subscription_id: null, number: 'INV-2', status: 'open', currency: 'usd', subtotal_cents: 500, tax_cents: 0, discount_cents: 0, total_cents: 500 });
const fail = recordFailure(store, inv2.id, 'card_declined');
check(fail.status === 'failed' && fail.failure_code === 'card_declined', 'failure recorded');
