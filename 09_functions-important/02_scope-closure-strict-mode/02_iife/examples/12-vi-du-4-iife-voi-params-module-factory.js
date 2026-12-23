const createStore = (function() {
  let storeId = 0; // private counter

  return function(name) {
    storeId++;
    const data = {};
    return {
      name,
      id: storeId,
      set(key, value) { data[key] = value; },
      get(key) { return data[key]; },
      getAll() { return { ...data }; } // return copy
    };
  };
})();

const store1 = createStore("Shop A");
const store2 = createStore("Shop B");
store1.set("item", "book");
console.log(store1.get("item")); // "book"
console.log(store2.get("item")); // undefined — separate instances
console.log(store1.id); // 1
console.log(store2.id); // 2 — storeId được closure giữ
