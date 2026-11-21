// Object: const khóa tham chiếu, nội dung vẫn đổi được
let dog = { name: "Spot", breed: "Dalmatian" };
console.log(dog.name);      // "Spot"
dog.name = "Rex";           // ✅ sửa thuộc tính
console.log(dog.name);      // "Rex"
// dog = {};                // ❌ TypeError

// Array: const khóa tham chiếu, vẫn push/pop được
const scores = [85, 90, 78];
scores.push(95);            // ✅ thêm phần tử
console.log(scores);        // [85, 90, 78, 95]
// scores = [];             // ❌ TypeError

// Object.freeze() — tạo immutable shallow copy
const frozen = Object.freeze({ name: "immutable" });
frozen.name = "changed";    // silently fails in strict mode
console.log(frozen.name);   // "immutable" — không đổi
