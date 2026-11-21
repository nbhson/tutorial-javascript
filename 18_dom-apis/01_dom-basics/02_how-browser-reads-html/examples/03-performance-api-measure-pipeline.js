// Navigation timing API
const perf = performance.getEntriesByType('navigation')[0];
console.log({
  dnsLookup: perf.domainLookupEnd - perf.domainLookupStart,
  tcpConnect: perf.connectEnd - perf.connectStart,
  ttfb: perf.responseStart - perf.requestStart, // time to first byte
  domParse: perf.domContentLoadedEventEnd - perf.navigationStart,
  loadComplete: perf.loadEventEnd - perf.navigationStart
});
