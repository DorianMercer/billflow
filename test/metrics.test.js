'use strict';
const metrics = require('../src/lib/metrics');
metrics.reset();
metrics.inc('invoices_total');
metrics.inc('invoices_total', 2);
check(metrics.render().indexOf('invoices_total 3') >= 0, 'counter renders');
