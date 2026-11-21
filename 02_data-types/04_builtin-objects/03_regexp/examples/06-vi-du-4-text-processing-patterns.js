// Chuẩn hóa nhiều khoảng trắng thành một
const messy = "Lỗi     cách      chữ";
console.log(messy.replace(/\s+/g, " "));       // "Lỗi cách chữ"

// Bỏ tag HTML (cơ bản — không an toàn cho HTML phức tạp)
const html = "<p>Xin <b>chào</b></p>";
console.log(html.replace(/<[^>]+>/g, ""));     // "Xin chào"

// Trích URL từ text
const text = "Visit https://example.com for more info.";
console.log(text.match(/https?:\/\/[^\s]+/g));  // ["https://example.com"]

// Tách CSV — chú ý field có dấu phẩy trong ngoặc kép
const csv = 'name,age,"Smith, John",city';
// split đơn giản (chưa handle quoted fields)
console.log(csv.split(","));                    // ["name","age","\"Smith"," John\"","city"]
