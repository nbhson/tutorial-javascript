function* infinite() { while (true) yield Math.random(); }
const it = infinite();
// for...of sẽ loop vô hạn — phải break chủ động
for (const v of it) { if (v > 0.9) break; }
