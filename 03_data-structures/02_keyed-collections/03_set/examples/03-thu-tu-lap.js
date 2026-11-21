const s = new Set(["b", "a", "c"]);
s.delete("b");
s.add("b");
[...s]; // ["a", "c", "b"] — "b" xuống cuối vì re-add
