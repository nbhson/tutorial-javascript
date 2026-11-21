let obj1 = {}, obj2 = {};
obj1.ref = obj2;
obj2.ref = obj1;     // circular
obj1 = null;
obj2 = null;
// Cả hai đều unreachable từ root → GC dọn được cả hai
// (Reference counting sẽ KHÔNG dọn được — đây là điểm khác biệt)
