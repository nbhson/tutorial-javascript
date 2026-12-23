const obj = { name: "test" };  // object trên heap
const arr = [1, 2, 3];        // array trên heap
const str = "hello";           // string có thể trên stack hoặc heap

// Khi gán: chỉ copy reference, không copy object
const ref = obj;
ref.name = "modified";
console.log(obj.name); // "modified" — cùng object trên heap
