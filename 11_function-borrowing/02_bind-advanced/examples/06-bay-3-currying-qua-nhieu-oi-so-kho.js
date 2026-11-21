// quá nested
const fn = baseFn.bind(null, a).bind(null, b).bind(null, c);
// nên dùng arrow hoặc partial helper
