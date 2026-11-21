// ✅ Map.groupBy — key là GIÁ TRỊ BẤT KỲ (object, NaN, -0...)
const people = [
  { name: 'Alice', age: 21 },
  { name: 'Max',   age: 20 },
  { name: 'Jane',  age: 20 },
];

const byAge = Map.groupBy(people, ({ age }) => age);
console.log(byAge.get(20)); // [{ name: 'Max', ... }, { name: 'Jane', ... }]

// Key là object — Object.groupBy KHÔNG làm được
const minAge = { adult: 18, senior: 65 };
const byCategory = Map.groupBy(people, p =>
  p.age >= minAge.senior ? minAge : p.age >= minAge.adult ? 'adult' : 'minor'
);
