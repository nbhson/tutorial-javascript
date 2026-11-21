// Monomorphic: cùng 1 shape → IC hit 100% → fastest
function fast(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i].value; // tất cả obj có cùng shape {value}
  }
  return sum;
}

// Polymorphic: 2-3 shapes → IC hit اکثر → okay
function medium(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i].value; // một số có {value}, một số có {value, extra}
  }
  return sum;
}

// Megamorphic: nhiều shapes → IC miss nhiều → slowest
function slow(objs) {
  for (const obj of objs) {
    obj.doSomething(); // mỗi obj khác shape hoàn toàn
  }
}
