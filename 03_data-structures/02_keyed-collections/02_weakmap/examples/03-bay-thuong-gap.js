// Bẫy: set bằng object tạm, get bằng object tạm khác
const wm = new WeakMap();
wm.set({ id: 1 }, "data");
wm.get({ id: 1 }); // undefined — 2 object khác reference!
