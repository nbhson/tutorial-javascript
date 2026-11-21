const obj = { 10: "a", 2: "b", 1: "c" };
Object.keys(obj);          // ["1", "2", "10"] — integer-like keys được sort!

const map = new Map([[10, "a"], [2, "b"], [1, "c"]]);
[...map.keys()];           // [10, 2, 1] — giữ đúng thứ tự chèn
