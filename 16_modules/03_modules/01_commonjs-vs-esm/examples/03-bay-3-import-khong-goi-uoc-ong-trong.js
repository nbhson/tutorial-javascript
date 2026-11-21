if (process.env.NODE_ENV === 'production') {
  import('./prod-config.js'); // ❌ SyntaxError
}
// Fix:
if (process.env.NODE_ENV === 'production') {
  const mod = await import('./prod-config.js'); // ✅ dynamic import
}
