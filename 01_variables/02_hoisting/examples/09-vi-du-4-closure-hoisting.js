function createGreeter(greeting) {
  // greeting được capture trong closure
  return function (name) {
    return `${greeting}, ${name}!`;
  };
}

const sayHi = createGreeter("Xin chào");
console.log(sayHi("Nam"));  // "Xin chào, Nam!"
console.log(sayHi("Hoa"));  // "Xin chào, Hoa!"
// greeting vẫn tồn tại trong closure scope — không bị GC thu hồi
