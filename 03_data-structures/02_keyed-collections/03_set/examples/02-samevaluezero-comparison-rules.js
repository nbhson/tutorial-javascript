const s = new Set();
s.add(NaN);
s.add(NaN);
s.size; // 1 — NaN "bằng" NaN trong Set (khác với ===!)

s.add(-0);
s.add(+0);
s.size; // vẫn 1 — -0 và +0 trùng nhau trong SameValueZero

s.add({ id: 1 });
s.add({ id: 1 });
s.size; // 3 — 2 object khác reference = 2 entry
