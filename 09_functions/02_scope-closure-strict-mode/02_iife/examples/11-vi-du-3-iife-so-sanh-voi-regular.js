// ❌ Regular object — properties accessible
const app = {
  cars: [],
  add(car) { this.cars.push(car); },
  all() { return this.cars; }
};
app.cars = null; // ⚠️ Có thể phá hủy data từ outside!

// ✅ IIFE — private closure
const appIIFE = (function() {
  const cars = []; // private
  return {
    add(car) { cars.push(car); },
    all() { return cars; } // return copy or reference? careful!
  };
})();
appIIFE.cars = null; // không ảnh hưởng — cars vẫn an toàn trong closure
