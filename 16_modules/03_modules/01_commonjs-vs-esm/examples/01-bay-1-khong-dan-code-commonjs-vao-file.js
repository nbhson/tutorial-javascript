// File có "type": "module" trong package.json
const fs = require('fs'); // ❌ ReferenceError: require is not defined
// Fix: import fs from 'fs';
