const raw = '{"id": 12345678901234567890, "price": 19.99}';

const parsed = JSON.parse(raw, (key, value, context) => {
  if (key === 'id') return BigInt(context.source); // giu nguyen chu so
  if (key === 'price') return Number(context.source);
  return value;
});

console.log(parsed.id); // 12345678901234567890n — khong mat do chinh xac
