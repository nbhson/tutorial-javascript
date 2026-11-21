const set = new Set();
set.add(NaN);
set.add(NaN);
set.size; // 1 — cùng key NaN, không duplicate
