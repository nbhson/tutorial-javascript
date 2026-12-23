   try {
     throw new Error("nguồn");
   } finally {
     throw new Error("finally"); // → lỗi "finally" override "nguồn"
   }
