// Memory usage
const v8 = require('v8');
console.log(v8.getHeapStatistics());

// Force GC
if (global.gc) {
    global.gc();
}
