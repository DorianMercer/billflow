'use strict';
const { periodFraction, prorate } = require('../src/services/proration');

const start = '2018-01-01T00:00:00Z';
const end = '2018-02-01T00:00:00Z';
check(periodFraction(start, end, start) === 1, 'full period remaining at start');
check(periodFraction(start, end, end) === 0, 'no period remaining at end');
const half = prorate(1000, start, end, '2018-01-16T00:00:00Z');
check(half > 400 && half < 600, 'mid-cycle proration is about half');
