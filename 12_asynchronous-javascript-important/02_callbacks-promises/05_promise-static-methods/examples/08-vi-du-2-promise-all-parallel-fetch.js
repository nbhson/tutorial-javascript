const p1 = new Promise((res) => setTimeout(() => { console.log("5s"); res([1]); }, 5000));
const p2 = new Promise((res) => setTimeout(() => { console.log("2.5s"); res([2, 3]); }, 2500));

Promise.all([p1, p2])
  .then(function (result) {
    const [arr1, arr2] = result;
    console.log(arr1.concat(arr2)); // [1, 2, 3] — chờ cả hai xong
  })
  .catch((err) => console.log(err));
