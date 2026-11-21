const a = { x: { a: 1 } };
const b = { x: { b: 2 } };
const merged = { ...a, ...b };
// { x: { b: 2 } } — a.x bị ghi đè hoàn toàn, không merge
