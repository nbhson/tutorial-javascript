const obj = { prop: "not-a-func" };
obj.prop?.();  // TypeError: obj.prop is not a function
// Chỉ an toàn khi prop tồn tại và là function
