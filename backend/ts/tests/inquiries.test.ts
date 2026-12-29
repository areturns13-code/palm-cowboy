import assert from 'node:assert/strict';
import { isValidInquiry } from '../src/utils/validate.js';

assert.equal(isValidInquiry({ name: 'Test', email: 'a@b.com', message: 'Hi' }), true);
assert.equal(isValidInquiry({ name: '', email: 'a@b.com', message: 'Hi' }), false);
