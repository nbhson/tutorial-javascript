// Nội dung app.js trong thư mục
const app2 = (function() {
  const cars = []; // private — ngoài không truy cập được

  return {
    all() { return cars; },
    add(car) { cars.push(car); },
    update(index) { cars.splice(index, 1); },
    // Không expose delete/remove — chỉ thông qua update
  };
})();

app2.add("Winner 2022");
console.log(app2.all()); // ["Winner 2022"]
// console.log(app2.cars); // undefined — private!
