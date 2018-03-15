'use strict';
const { cents, fromCents, sum, allocate } = require('../src/lib/money');

check(cents(19.99) === 1999, 'cents rounds to minor units');
check(fromCents(1999) === 19.99, 'fromCents inverts');
check(sum([100, 200, 50]) === 350, 'sum adds');
const parts = allocate(1000, [1, 1, 1]);
check(parts.reduce((a, b) => a + b, 0) === 1000, 'allocate preserves total');
check(Math.max.apply(null, parts) - Math.min.apply(null, parts) <= 1, 'allocate is fair');
