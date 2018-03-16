'use strict';

// Lightweight argument validation used at the service boundary.
function required(value, name) {
  if (value === undefined || value === null || value === '') {
    throw new Error('missing required field: ' + name);
  }
  return value;
}

function positive(value, name) {
  if (typeof value !== 'number' || value <= 0) {
    throw new Error(name + ' must be a positive number');
  }
  return value;
}

function oneOf(value, allowed, name) {
  if (!allowed.includes(value)) {
    throw new Error(name + ' must be one of ' + allowed.join(', '));
  }
  return value;
}

module.exports = { required, positive, oneOf };
