# Hướng dẫn sử dụng Garbage Collection Demo

Đây là "sổ tay vận hành" cho demo Garbage Collection — đọc để biết chạy demo ở đâu (browser/Node), theo dõi bộ nhớ bằng cách nào, và xử lý khi demo không chạy như ý.

## 📁 Cấu trúc thư mục

```
1.3_garbage-collection/
├── README.md                    # Giải thích chi tiết về GC
├── garbage-collection-examples.js  # Code ví dụ thực tế
├── index.html                   # Demo web interface
└── HOW_TO_USE.md               # Hướng dẫn này
```

## 🚀 Cách chạy demo

Mục này chỉ ra ba "sân" chạy demo — chọn một trong ba tùy bạn muốn nhìn kết quả trực quan (browser) hay đo số liệu (Node).

### 1. Chạy trong trình duyệt

1. Mở file `index.html` trong trình duyệt web
2. Demo sẽ tự động chạy khi trang load
3. Sử dụng các nút để:
   - **▶️ Chạy Demo**: Chạy lại toàn bộ demo
   - **🗑️ Xóa Console**: Xóa output trong console
   - **🔄 Force GC**: Force garbage collection (nếu có sẵn)

### 2. Chạy trong Node.js

> 📄 **Code ví dụ:** [`examples/01-2-chay-trong-node-js.sh`](examples/01-2-chay-trong-node-js.sh)

### 3. Chạy trong browser console

1. Mở DevTools (F12)
2. Copy và paste code từ `garbage-collection-examples.js`
3. Nhấn Enter để chạy

## 📊 Monitoring Memory Usage

Mục này cho bạn "đồng hồ đo nước" của bộ nhớ — đọc code để xem cách truy vấn số MB đang dùng từ browser và Node.

### Trong Browser

> 📄 **Code ví dụ:** [`examples/02-trong-browser.js`](examples/02-trong-browser.js)

### Trong Node.js

> 📄 **Code ví dụ:** [`examples/03-trong-node-js.js`](examples/03-trong-node-js.js)

## 🔍 Chrome DevTools Memory Tab

Mục này hướng dẫn chụp "ảnh chụp X-quang" heap — so sánh hai snapshot trước/sau là thấy object nào chưa được dọn.

1. Mở DevTools → Memory tab
2. Chọn "Heap snapshot"
3. Chụp snapshot trước và sau khi chạy demo
4. So sánh để thấy sự thay đổi memory

## 📝 Các ví dụ trong demo

Mục này là "thực đơn" 7 phần của demo — mỗi phần minh họa một khía cạnh của GC, từ tham chiếu cơ bản đến object pool.

### 1. Basic Reference Example
- Tạo object và tham chiếu
- Xóa tham chiếu từng bước
- Quan sát khi object được GC

### 2. Circular Reference Example
- Tạo circular reference
- Chứng minh Mark and Sweep xử lý được circular reference

### 3. Memory Leak Examples
- **Global Variables**: Thiếu var/let/const
- **Event Listeners**: Không remove listeners
- **Closures**: Giữ data lớn trong closure

### 4. Weak References
- Sử dụng WeakMap
- Thấy cách weak references cho phép GC

### 5. Object Pool
- Implement object pooling
- Tái sử dụng objects thay vì tạo mới

### 6. Performance Monitoring
- Theo dõi memory usage
- Simulate memory allocation

### 7. Best Practices
- Local variables
- Proper cleanup
- Efficient loops

> **Tóm gọn 1 câu:** Demo đi từ "GC dọn gì" (reference, circular) đến "cái gì làm GC bó tay" (leak) và "cách sống chung thông minh" (weak ref, pooling).

## 🛠️ Troubleshooting

Mục này là "số điện thoại sửa chữa" — demo lỗi gì thì tra đúng dòng dưới đây.

### Force GC không hoạt động
- Trong browser: Chỉ hoạt động trong DevTools
- Trong Node.js: Cần flag `--expose-gc`

### Memory info không hiển thị
- `performance.memory` chỉ có trong Chrome
- Trong Firefox/Safari sẽ không có thông tin này

### Demo chạy chậm
- Đây là bình thường, GC có thể mất thời gian
- Memory usage có thể tăng trước khi GC chạy

## 📚 Tài liệu tham khảo

- [MDN - Memory Management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Memory_Management)
- [V8 Garbage Collection](https://v8.dev/blog/free-buffer)
- [Chrome DevTools Memory](https://developers.google.com/web/tools/chrome-devtools/memory-problems)

## 🎯 Mục tiêu học tập

Mục này là "bảng thành tích" bạn nên đạt được sau demo — quay lại checklist này để tự kiểm tra.

Sau khi hoàn thành demo này, bạn sẽ hiểu:

1. ✅ Cách GC hoạt động trong JavaScript
2. ✅ Các loại memory leaks và cách tránh
3. ✅ Best practices để tối ưu memory
4. ✅ Cách monitor memory usage
5. ✅ Sử dụng WeakMap/WeakSet
6. ✅ Implement object pooling

> **Tóm gọn 1 câu:** Hoàn thành demo là bạn hiểu cả chu trình "sinh — sống — bị dọn" của object trong bộ nhớ JS, và biết cách can thiệp/tối ưu từng khâu.

## 💡 Tips

Mục này là vài lời khuyên ngắn để "chơi" demo hiệu quả hơn.

- Chạy demo nhiều lần để thấy pattern
- Thử nghiệm với các giá trị khác nhau
- Sử dụng DevTools Memory tab để quan sát chi tiết
- Thực hành viết code tránh memory leaks 

> **Tóm gọn 1 câu:** Chạy nhiều lần, chụp nhiều snapshot, thử cố tình gây leak — demo này học hay nhất khi bạn "bẻ khóa" nó.