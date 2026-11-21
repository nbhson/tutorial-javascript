import fs from 'fs';
const data = require('./data.json'); // ❌ ReferenceError: require is not defined
// Fix: import() hoặc createRequire
