   [1, 2, 3].some(x => x > 5); // false — không có phần tử > 5
   [1, 2, 3].every(x => x > 0); // true — tất cả > 0
   [1, 2, 3].every(x => x > 0); // true (early exit tại x=1? không, check all)
