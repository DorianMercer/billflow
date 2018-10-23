'use strict';

const express = require('express');
const invoices = require('../../repos/invoices');
const { recordPayment } = require('../../services/payments');

module.exports = function (store) {
  const router = express.Router();
  router.get('/', function (req, res) { res.json(invoices.open(store)); });
  router.post('/:id/pay', function (req, res) {
    const inv = invoices.get(store, Number(req.params.id));
    if (!inv) return res.status(404).json({ error: 'not found' });
    res.status(201).json(recordPayment(store, inv.id, req.body.amount_cents, req.body.method));
  });
  return router;
};
