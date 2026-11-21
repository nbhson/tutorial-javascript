   for (let i = 0; i < 5; i++) {
     if (i === 2) break;
     continue; // không bao giờ đến được
     console.log(i);
   }
   // Kết quả: chỉ in 0, 1 rồi break
