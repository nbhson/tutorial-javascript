const store = { items: [1, 2], count() { return this.items.length; } };
const getCount = store.count;
getCount(); // TypeError: Cannot read properties of undefined
