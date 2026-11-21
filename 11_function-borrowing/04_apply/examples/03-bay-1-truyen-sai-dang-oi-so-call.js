const nums = [1, 2, 3];
Math.max.call(null, nums);   // NaN — nums là 1 đối số duy nhất (array)
Math.max.apply(null, nums);  // 3 ✅ — array được spread thành 3 đối số
