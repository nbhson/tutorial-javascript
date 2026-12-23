function pizza(order, ...toppings) {
  const defaultToppings = ["cheese", "tomato"];
  const allToppings = toppings.length > 0 ? toppings : defaultToppings;
  return `${order} pizza with ${allToppings.join(", ")}`;
}
console.log(pizza("large"));             // "large pizza with cheese, tomato"
console.log(pizza("medium", "mushroom")); // "medium pizza with mushroom"
console.log(pizza("small", "pepperoni", "olive")); // "small pizza with pepperoni, olive"
