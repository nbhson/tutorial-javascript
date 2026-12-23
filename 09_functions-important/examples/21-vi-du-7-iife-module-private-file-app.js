const app = (function() {
  const cars = []; // private
  return {
    add: car => cars.push(car),
    all: () => [cars]
  };
})();
app.add("Winner 2022");
console.log(app.all()); // [["Winner 2022"]]
