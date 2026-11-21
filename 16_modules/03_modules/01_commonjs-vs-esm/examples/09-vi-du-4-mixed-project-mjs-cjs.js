// app.mjs — ESM file
import { func_1 } from './logger/function.mjs';
func_1('from ESM');

// legacy.cjs — CommonJS file
const { legacyFunc } = require('./legacy-module.cjs');
legacyFunc();
