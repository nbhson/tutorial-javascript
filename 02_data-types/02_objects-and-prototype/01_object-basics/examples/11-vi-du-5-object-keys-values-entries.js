const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2024,
  color: "White",
};

// Object.keys — mảng các key (own enumerable)
console.log(Object.keys(car));
// ["brand", "model", "year", "color"]

// Object.values — mảng các giá trị
console.log(Object.values(car));
// ["Toyota", "Camry", 2024, "White"]

// Object.entries — mảng các [key, value] pairs
console.log(Object.entries(car));
// [["brand","Toyota"], ["model","Camry"], ["year",2024], ["color","White"]]

// Ứng dụng: Object.fromEntries (ES2019) — reverse entries
const entries = Object.entries(car);
const carCopy = Object.fromEntries(entries);

// Transform values: capitalize string values
const transformed = Object.fromEntries(
  Object.entries(car).map(([k, v]) => [k, String(v).toUpperCase()])
);
console.log(transformed.brand); // "TOYOTA"
