const set = new Set();
set.add(-0);
set.add(+0);
set.size; // 1 — SameValueZero coi -0 === +0
