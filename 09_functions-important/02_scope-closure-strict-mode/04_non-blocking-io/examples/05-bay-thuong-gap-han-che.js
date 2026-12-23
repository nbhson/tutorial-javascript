   console.log("A");
   setTimeout(() => console.log("B"), 0);
   console.log("C");
   // Kết quả: A → C → B (không phải A → B → C!)
