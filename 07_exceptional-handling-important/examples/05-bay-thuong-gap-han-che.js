   // ❌ Tránh
   throw "đây là lỗi";
   throw { code: 400, message: "Bad request" };
   // ✅ Nên dùng
   throw new Error("đây là lỗi");
   throw new TypeError("tham số phải là string");
