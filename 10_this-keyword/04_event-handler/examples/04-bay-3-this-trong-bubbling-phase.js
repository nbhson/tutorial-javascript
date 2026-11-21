parent.addEventListener("click", function () {
  console.log(this === parent); // true — listener trên parent
});
child.click(); // vẫn true vì listener đăng ký trên parent
