// Truoc ES2026: cach kiem tra de bi qua mat
function handleError(err) {
  if (err instanceof Error) { ... } // sai voi cross-realm, co the bi gia mao
  if (err && err.stack) { ... }     // moi object co .stack deu "la error"?
}
