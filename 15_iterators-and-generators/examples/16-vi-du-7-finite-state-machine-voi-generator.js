function* trafficLight() {
  while (true) {
    yield { color: 'đỏ',    msg: 'Dừng' };
    yield { color: 'vàng',  msg: 'Cẩn thận' };
    yield { color: 'xanh',  msg: 'Đi' };
  }
}

const light = trafficLight();
console.log(light.next().value); // { color: 'đỏ', msg: 'Dừng' }
console.log(light.next().value); // { color: 'vàng', msg: 'Cẩn thận' }
console.log(light.next().value); // { color: 'xanh', msg: 'Đi' }
console.log(light.next().value); // { color: 'đỏ', msg: 'Dừng' } — cycle
