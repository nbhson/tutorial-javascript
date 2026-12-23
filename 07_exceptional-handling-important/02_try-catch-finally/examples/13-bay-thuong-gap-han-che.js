   // ❌ Bắt mọi lỗi, kể cả lỗi không mong đợi
   catch (e) { console.log("error"); }
   // ✅ Phân biệt và re-throw lỗi không biết xử lý
   catch (e) {
     if (e instanceof NetworkError) handleNetwork(e);
     else throw e;
   }
