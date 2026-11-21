   // ❌ Quên await — result là Promise, không phải value
   const data = fetch("/api/data");
   console.log(data.name); // undefined — data là Promise object

   // ✅ Đúng
   const response = await fetch("/api/data");
   const data = await response.json();
   console.log(data.name); // actual data
