'use strict';

const express = require('express');
const customers = require('../../repos/customers');
const metrics = require('../../lib/metrics');

module.exports = function (store) {
  const router = express.Router();
  router.post('/', function (req, res) {
    const c = customers.create(store, req.body);
    metrics.inc('customers_created_total');
    res.status(201).json(c);
  });
  router.get('/:id', function (req, res) {
    const c = customers.get(store, Number(req.params.id));
    if (!c) return res.status(404).json({ error: 'not found' });
    res.json(c);
  });
  return router;
};
