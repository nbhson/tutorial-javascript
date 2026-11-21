const arr = [1, NaN, 3];
arr.indexOf(NaN);     // -1  ← SameValueZero fails for NaN!
arr.findIndex(x => Object.is(x, NaN)); // 1  ← correct
