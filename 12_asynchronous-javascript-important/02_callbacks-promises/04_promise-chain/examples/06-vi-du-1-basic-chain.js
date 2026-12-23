Promise.resolve(1)
  .then((v) => v + 1)                      // 2 (giá trị thường)
  .then((v) => new Promise((res) =>
    setTimeout(() => res(v * 10), 0)))     // chờ promise → 20
  .then((v) => console.log(v))             // 20
  .catch((err) => console.log("Fail", err))
  .finally(() => console.log("Done"));     // luôn chạy
