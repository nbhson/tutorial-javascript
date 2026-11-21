const age = 18;                  // global
{
  const age = 16;                // block 1 — override global age
  {
    const age = 12;              // block 2 — override block 1 age
    {
      console.log(age);          // 12 — thằng gần nhất bên trong
      // nếu chưa khai báo `const age` ở đây, sẽ trả về age của scope ngoài
    }
  }
}
console.log(age);                // 18 — global scope
