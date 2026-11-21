// ❌ Trước: reduce thủ công
const groupedOld = inventory.reduce((acc, item) => {
  (acc[item.type] ??= []).push(item);
  return acc;
}, {});

// ✅ Mới: Object.groupBy — key là string (coerced)
const inventory = [
  { name: 'asparagus', type: 'veg', qty: 5 },
  { name: 'bananas',   type: 'fruit', qty: 0 },
  { name: 'goat',      type: 'meat', qty: 23 },
  { name: 'cherries',  type: 'fruit', qty: 5 },
];

const result = Object.groupBy(inventory, ({ type }) => type);
// {
//   veg:   [{ name: 'asparagus', type: 'veg', qty: 5 }],
//   fruit: [{ name: 'bananas', ... }, { name: 'cherries', ... }],
//   meat:  [{ name: 'goat', ... }]
// }
