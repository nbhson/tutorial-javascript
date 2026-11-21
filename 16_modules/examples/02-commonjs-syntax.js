// module.js
const TYPE_LOG = 'log';
function logger(log) { console.log(log); }
module.exports = { TYPE_LOG, logger };
// hoặc
exports.logger = logger;

// consumer.js
const { TYPE_LOG, logger } = require('./module.js');
