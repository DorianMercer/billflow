'use strict';

const crypto = require('crypto');
const endpoints = require('../repos/webhook_endpoints');
const deliveries = require('../repos/webhook_deliveries');
const events = require('../repos/events');

// Sign a payload the way Stripe-style consumers verify it: HMAC-SHA256 over the
// timestamped body, so receivers can reject replays.
function sign(secret, payload, timestamp) {
  const signed = timestamp + '.' + JSON.stringify(payload);
  return crypto.createHmac('sha256', secret).update(signed).digest('hex');
}

function emit(store, orgId, type, data) {
  const event = events.create(store, { org_id: orgId, type, data });
  for (const ep of endpoints.byOrg(store, orgId)) {
    if (ep.events.length && !ep.events.includes(type)) continue;
    deliveries.create(store, { endpoint_id: ep.id, event_type: type, payload: data, status_code: null });
  }
  return event;
}

module.exports = { sign, emit };
