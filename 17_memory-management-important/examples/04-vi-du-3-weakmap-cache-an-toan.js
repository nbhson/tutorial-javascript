const cache = new WeakMap();
let key = { id: 1 };
cache.set(key, "cached value");
key = null; // key hết reference → entry trong WeakMap sẵn sàng bị GC thu hồi
// Không giống Map — Map giữ key mạnh, WeakMap giữ key yếu
