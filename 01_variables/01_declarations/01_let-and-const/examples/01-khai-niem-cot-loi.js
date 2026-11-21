{
  let course = "JS Basic";
  {
    let course = "JS enhancement"; // biến trùng tên trong block lồng nhau là hợp lệ
    console.log(course);           // "JS enhancement" — truy cập thằng gần nhất (shadowing)
  }
}
console.log(course); // ❌ ReferenceError — course không tồn tại ngoài block
