// Module pattern bằng IIFE
const app = (function() {
  const cars = []; // private — ngoài không truy cập được
  return {
    add: car => cars.push(car),
    all: () => [cars]
  };
})();
app.add("Winner 2022");
console.log(app.all()); // [["Winner 2022"]]
// console.log(app.cars); // undefined — private!
