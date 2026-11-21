button.addEventListener("click", function () {
  console.log(this === button); // true — function thường
});

button.addEventListener("click", () => {
  console.log(this === button); // false — arrow kế thừa outer this
});
