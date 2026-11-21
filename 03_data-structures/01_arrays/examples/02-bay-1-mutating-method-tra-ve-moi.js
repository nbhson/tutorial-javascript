const arr = [3, 1, 2];
arr.sort();            // [1, 2, 3] — MUTATES original!
const sorted = arr.slice().sort(); // clone trước khi sort
arr.reverse();         // also mutates!
const reversed = [...arr].reverse();
