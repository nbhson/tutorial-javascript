// ESM file — cần dùng require
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const lodash = require('lodash'); // ✅ work around
