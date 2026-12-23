// Biến global không khai báo var/let/const
leakedVar = "I will never be GC'd"; // tạo property trên globalThis
