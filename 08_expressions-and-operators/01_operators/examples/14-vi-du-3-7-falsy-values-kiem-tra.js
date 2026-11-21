const falsyValues = [0, NaN, "", '', false, null, undefined];
for (const val of falsyValues) {
  if (val) {
    console.log(val, "is truthy");
  } else {
    console.log(val, "is falsy"); // tất cả đều vào đây
  }
}
// 0 is falsy
// NaN is falsy
// "" is falsy
// "" is falsy
// false is falsy
// null is falsy
// undefined is falsy
