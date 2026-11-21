// Khi package.json có "type": "module"
const chalk = require('chalk'); // ❌ ERR_REQUIRE_ESM
// Fix: import chalk from 'chalk';
// Hoặc: const { createRequire } = await import('module');
//        const require = createRequire(import.meta.url);
