console.log("5" + 3);       // "53"  — string wins, concat
console.log("5" - 3);       // 2     — arithmetic, coerce to number
console.log(null + 1);      // 1     — null → 0
console.log(undefined + 1); // NaN   — undefined → NaN
console.log(true + 1);      // 2     — true → 1
console.log(false - 1);     // -1    — false → 0
