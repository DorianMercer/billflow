'use strict';
const { makeRegistry } = require('../src/lib/idempotency');

const reg = makeRegistry();
let calls = 0;
const a = reg.run('k1', function () { calls += 1; return 42; });
const b = reg.run('k1', function () { calls += 1; return 99; });
check(a === 42 && b === 42, 'idempotent replay returns the first result');
check(calls === 1, 'the action ran exactly once');
check(reg.has('k1'), 'key is remembered');
reg.forget('k1');
check(!reg.has('k1'), 'key can be forgotten');
