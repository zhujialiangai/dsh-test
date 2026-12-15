const assert = require('node:assert');
const { sub } = require('./utils');
assert.strictEqual(sub(5, 2), 3);
console.log('test passed: sub(5, 2) === 3');
