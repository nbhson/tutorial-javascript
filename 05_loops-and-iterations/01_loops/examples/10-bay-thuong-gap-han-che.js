   const courses = ["HTML", "CSS"];
   courses.length = 5; // tạo 3 ô trống
   for (const k in courses) console.log(k); // chỉ in "0", "1"
   // for...of sẽ in "HTML", "CSS", undefined, undefined, undefined
