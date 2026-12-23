   // ❌ Quá chung
   catch (e) { console.log(e); }
   // ✅ Phân loại
   catch (e) {
     if (e instanceof TypeError) handleTypeError(e);
     else if (e instanceof ReferenceError) handleRefError(e);
     else throw e; // re-throw lỗi không mong đợi
   }
