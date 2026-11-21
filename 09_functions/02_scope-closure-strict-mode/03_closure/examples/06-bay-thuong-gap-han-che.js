   function attachHandler() {
     const largeData = new Array(1000000).fill("data"); // large array
     document.getElementById("btn").addEventListener("click", function() {
       console.log(largeData.length); // closure giữ largeData
     });
     // largeData KHÔNG bao giờ bị GC vì closure giữ reference
   }
   // ✅ Giải pháp: null reference khi không cần
   // document.getElementById("btn").removeEventListener(...)
