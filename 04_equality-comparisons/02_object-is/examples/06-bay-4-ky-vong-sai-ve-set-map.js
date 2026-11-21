// Nhầm tưởng: "Map dùng Object.is nên -0 và +0 là 2 key"
const m = new Map();
m.set(0, "zero");
m.has(-0); // true — Map dùng SameValueZero: -0 và +0 là CÙNG key!
// Object.is phân biệt ±0, SameValueZero thì không — khác nhau đúng một điểm này.
