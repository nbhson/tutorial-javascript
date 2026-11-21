   // ❌ Thiếu hasOwnProperty — duyệt cả prototype methods
   for (let key in this) {
     callBack(this[key], key, this);
   }
   // ✅ Đúng — chỉ own properties
   for (let key in this) {
     if (this.hasOwnProperty(key)) {
       callBack(this[key], key, this);
     }
   }
