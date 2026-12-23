const ShoppingCart = (function() {
  // Private state
  let items = [];
  let nextId = 1;

  // Private helper
  function calculateTotal() {
    return items.reduce((sum, item) => sum + item.price, 0);
  }

  // Public API
  return {
    addItem(name, price) {
      items.push({ id: nextId++, name, price });
    },
    removeItem(id) {
      items = items.filter(item => item.id !== id);
    },
    getTotal() {
      return calculateTotal();
    },
    getItems() {
      return [...items]; // return copy, not reference
    },
    clear() {
      items = [];
      nextId = 1;
    }
  };
})();

ShoppingCart.addItem("Áo", 200000);
ShoppingCart.addItem("Quần", 300000);
console.log(ShoppingCart.getTotal()); // 500000
console.log(ShoppingCart.getItems()); // [{id:1,name:"Áo",price:200000}, ...]
// items và nextId không accessible từ outside
