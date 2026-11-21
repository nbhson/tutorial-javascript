   // ❌ Bắt chung chung
   catch (e) { handleAll(e); }
   // ✅ Bắt có chọn lọc
   catch (e) {
     if (e instanceof TypeError) handleType(e);
     else if (e instanceof ReferenceError) handleRef(e);
     else throw e; // re-throw
   }
