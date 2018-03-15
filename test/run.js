'use strict';

// Minimal zero-dependency runner: discovers every *.test.js under test/ and
// executes it. Test files call the global `check(cond, msg)`.
const fs = require('fs');
const path = require('path');

let passed = 0;
global.check = function (cond, msg) {
  if (!cond) {
    console.error('FAIL: ' + msg);
    process.exit(1);
  }
  passed += 1;
};

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) walk(p);
    else if (p.endsWith('.test.js')) require(p);
  }
}

walk(__dirname);
console.log('all ' + passed + ' checks passed');
