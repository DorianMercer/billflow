'use strict';

const express = require('express');
const subscriptions = require('../../repos/subscriptions');
const { cancel } = require('../../services/subscriptions');

module.exports = function (store) {
  const router = express.Router();
  router.get('/:customerId', function (req, res) {
    res.json(subscriptions.byCustomer(store, Number(req.params.customerId)));
  });
  router.post('/:id/cancel', function (req, res) {
    res.json(cancel(store, Number(req.params.id), !!req.body.at_period_end));
  });
  return router;
};
