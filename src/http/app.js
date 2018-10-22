'use strict';

const express = require('express');
const { Store } = require('../store');
const metrics = require('../lib/metrics');

// A single in-process store for the demo server; production injects a pg store.
function createApp(store) {
  store = store || new Store();
  const app = express();
  app.use(express.json());
  app.locals.store = store;

  app.get('/healthz', function (req, res) { res.json({ status: 'ok' }); });
  app.get('/metrics', function (req, res) { res.type('text/plain').send(metrics.render()); });

  app.use('/v1/customers', require('./routes/customers')(store));
  app.use('/v1/invoices', require('./routes/invoices')(store));
  app.use('/v1/subscriptions', require('./routes/subscriptions')(store));

  app.use(function (err, req, res, next) { // eslint-disable-line no-unused-vars
    res.status(400).json({ error: err.message });
  });
  return app;
}

module.exports = { createApp };
