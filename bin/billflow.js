'use strict';

// billflow admin CLI. Real deployments run `billflow billing-run` from cron.
const { Store } = require('../src/store');
const { runBilling } = require('../src/services/billing_run');
const reporting = require('../src/services/reporting');

function main(argv) {
  const cmd = argv[0];
  const store = new Store();
  if (cmd === 'billing-run') {
    console.log(JSON.stringify(runBilling(store, function () { return true; })));
  } else if (cmd === 'mrr') {
    console.log('MRR (cents):', reporting.mrr(store));
  } else {
    console.log('usage: billflow <billing-run|mrr>');
  }
}

main(process.argv.slice(2));
