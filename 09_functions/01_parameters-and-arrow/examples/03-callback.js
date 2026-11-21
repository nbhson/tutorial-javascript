function forEach(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i, arr); // gọi callback với 3 args
  }
}
forEach([1, 2, 3], (val, idx) => console.log(idx, val));
