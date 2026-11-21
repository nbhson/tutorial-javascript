function* gen() { console.log('chạy!'); yield 1; }
const g = gen();  // ⚠️ log 'chạy!' CHƯA in — cần g.next() mới chạy
g.next();         // bây giờ mới in 'chạy!' và nhả 1
