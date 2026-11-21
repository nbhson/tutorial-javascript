const data = [{ id: 1 }, { id: 2 }];
const byId = Object.groupBy(data, ({ id }) => id);
console.log(Object.keys(byId)); // ['1', '2'] — keys đều là STRING
byId[1]   // vẫn work (coerce) nhưng byId['1'] cũng vậy
Map.groupBy(data, ({ id }) => id).get(1) // ✅ giữ nguyên number key
