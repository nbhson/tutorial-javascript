const inventory = [
  { name: 'asparagus', type: 'veg', qty: 5 },
  { name: 'bananas',   type: 'fruit', qty: 0 },
  { name: 'goat',      type: 'meat', qty: 23 },
];

// ❌ Trước: reduce thủ công
const old = inventory.reduce((acc, item) => {
  (acc[item.type] ??= []).push(item);
  return acc;
}, {});

// ✅ Object.groupBy — key bị coerce thành string
const byType = Object.groupBy(inventory, ({ type }) => type);
// { veg: [...], fruit: [...], meat: [...] }

// ✅ Map.groupBy — key giữ nguyên kiểu (object, number, NaN...)
const byQty = Map.groupBy(inventory, ({ qty }) => (qty > 0 ? 'inStock' : 'soldOut'));
console.log(byQty.get('inStock')); // các item còn hàng
