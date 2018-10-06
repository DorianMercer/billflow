'use strict';
const { Store } = require('../src/store');
const taxRates = require('../src/repos/tax_rates');
const { computeTax } = require('../src/services/tax');

const store = new Store();
taxRates.create(store, { org_id: 1, region: 'CA', percentage: '8.50', inclusive: false });
check(computeTax(store, 'CA', 1000, false) === 85, 'exclusive tax adds on top');
check(computeTax(store, 'CA', 1000, true) === 0, 'tax-exempt customer pays no tax');
check(computeTax(store, 'ZZ', 1000, false) === 0, 'no rate => no tax');
