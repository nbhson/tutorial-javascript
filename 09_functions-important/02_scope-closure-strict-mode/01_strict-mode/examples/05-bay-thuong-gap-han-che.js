   console.log("non-strict part"); // chạy được, không bị check
   "use strict"; // quá muộn cho dòng trên
   x = 100; // TypeError — strict activated from here
