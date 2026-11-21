// Root elements
console.log(document.documentElement.tagName); // "HTML"
console.log(document.head.tagName);            // "HEAD"
console.log(document.body.tagName);            // "BODY"

// Metadata
console.log(document.title);        // đọc tiêu đề
document.title = "Trang mới";       // đổi tiêu đề (visible trên tab)
console.log(document.URL);          // URL đầy đủ
console.log(document.domain);       // tên miền
console.log(document.referrer);     // trang đến trước
console.log(document.lastModified); // ngày sửa đổi
