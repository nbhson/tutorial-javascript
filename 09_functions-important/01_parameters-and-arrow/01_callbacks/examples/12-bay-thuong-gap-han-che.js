   const arr = [1, 2];
   arr.length = 5;
   for (let key in arr) console.log(key); // "0", "1" — bỏ qua empty slots
