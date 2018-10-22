'use strict';

// Idempotency keys: a mutating request carrying the same key returns the first
// result instead of performing the action twice (critical for payment APIs).
function makeRegistry() {
  const seen = {};
  return {
    run: function (key, fn) {
      if (key && Object.prototype.hasOwnProperty.call(seen, key)) {
        return seen[key];
      }
      const result = fn();
      if (key) seen[key] = result;
      return result;
    },
    has: function (key) {
      return Object.prototype.hasOwnProperty.call(seen, key);
    },
    forget: function (key) {
      delete seen[key];
    },
  };
}

module.exports = { makeRegistry };
