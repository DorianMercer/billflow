'use strict';
const { Store } = require('../src/store');
const customers = require('../src/repos/customers');
const taxRates = require('../src/repos/tax_rates');
const coupons = require('../src/repos/coupons');
const lines = require('../src/repos/invoice_lines');
const { draftInvoice, finalize } = require('../src/services/invoicing');

const store = new Store();
const customer = customers.create(store, { org_id: 1, name: 'Acme', email: 'a@acme.test', currency: 'usd', balance_cents: 0, tax_exempt: false });
taxRates.create(store, { org_id: 1, region: 'CA', percentage: '10.00', inclusive: false });
coupons.create(store, { org_id: 1, code: 'TEN', percent_off: null, amount_off_cents: 100, duration: 'once', max_redemptions: null, times_redeemed: 0 });
const inv = draftInvoice(store, customer, [
  { description: 'Pro plan', quantity: 1, unit_amount_cents: 2000, amount_cents: 2000 },
], { region: 'CA', coupon: 'TEN' });
check(inv.subtotal_cents === 2000, 'subtotal');
check(inv.discount_cents === 100, 'fixed discount applied');
check(inv.tax_cents === 190, 'tax on discounted base');
check(inv.total_cents === 2090, 'total = base - discount + tax');
check(lines.byInvoice(store, inv.id).length === 1, 'line persisted');
const open = finalize(store, inv.id, 30);
check(open.status === 'open' && open.due_date, 'finalised with due date');
