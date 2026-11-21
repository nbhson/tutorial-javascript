# Currying (Áp dụng từng phần)

> Source: [https://javascript.info/currying-partials](https://javascript.info/currying-partials)

<!-- fetched: 2026-09-14 -->

Đã bao giờ bạn muốn đưa dữ liệu cho một hàm **từng phần một**, thay vì dồn hết vào một lần gọi chưa? Đó chính là bài toán mà [Currying](https://en.wikipedia.org/wiki/Currying) giải quyết — một kỹ thuật nâng cao khi làm việc với hàm, dùng được không chỉ trong JavaScript mà còn ở nhiều ngôn ngữ khác.

Currying là một phép biến đổi hàm: chuyển hàm từ cách gọi `f(a, b, c)` sang cách gọi `f(a)(b)(c)`. Hãy hình dung như điền phiếu đăng ký theo từng ô: bạn đưa "họ tên" trước, "tuổi" sau, "email" cuối cùng — thay vì nộp cả tập hồ sơ một lần.

Lưu ý quan trọng: currying không gọi hàm. Nó chỉ biến đổi nó — giống như gói quà chứ chưa trao quà.

Hãy xem một ví dụ trước để hiểu rõ hơn những gì ta đang nói, rồi sau đó xem các ứng dụng thực tế.

Chúng ta sẽ tạo một hàm helper `curry(f)` thực hiện currying cho một `f` hai đối số. Nói cách khác, `curry(f)` cho `f(a, b)` hai đối số chuyển đổi nó thành một hàm chạy như `f(a)(b)`:

```
function curry(f) { // curry(f) thực hiện biến đổi currying
  return function(a) {
    return function(b) {
      return f(a, b);
    };
  };
}

// usage
function sum(a, b) {
  return a + b;
}

let curriedSum = curry(sum);

alert( curriedSum(1)(2) ); // 3
```

Như bạn có thể thấy, implementation rất đơn giản: đó chỉ là hai wrapper "bọc" nhau.

- Kết quả của `curry(func)` là wrapper `function(a)`.
- Khi nó được gọi như `curriedSum(1)`, đối số được lưu trong Lexical Environment — tưởng như bạn cất tạm tờ giấy ghi chú vào túi — và một wrapper mới được trả về `function(b)`.
- Sau đó wrapper này được gọi với `2` là đối số, và nó chuyển cuộc gọi đến `sum` gốc.

> **Tóm gọn 1 câu:** Currying biến `f(a, b)` thành `f(a)(b)` bằng cách "cất tạm" từng đối số vào các wrapper — hàm gốc vẫn nguyên vẹn.

Các implementation currying nâng cao hơn, chẳng hạn như [\_.curry](https://lodash.com/docs#curry) từ thư viện lodash, trả về một wrapper cho phép một hàm được gọi cả theo cách thông thường và theo cách từng phần:

```
function sum(a, b) {
  return a + b;
}

let curriedSum = _.curry(sum); // sử dụng _.curry từ thư viện lodash

alert( curriedSum(1, 2) ); // 3, vẫn có thể gọi bình thường
alert( curriedSum(1)(2) ); // 3, gọi từng phần
```

## [Currying? Để làm gì?](#currying-what-for)

Mục này trả lời câu hỏi "currying để làm gì" — qua một ví dụ logging thực tế, bạn sẽ thấy nó giúp tạo ra các hàm "cài sẵn" một phần đối số tiện dụng thế nào.

Để hiểu các lợi ích, ta cần một ví dụ thực tế xứng đáng.

Giả sử ta có hàm logging `log(date, importance, message)` định dạng và xuất thông tin. Trong các dự án thực tế, các hàm như vậy còn có nhiều tính năng hữu ích như gửi logs qua mạng, nhưng ở đây ta chỉ dùng `alert` cho gọn:

```
function log(date, importance, message) {
  alert(`[${date.getHours()}:${date.getMinutes()}] [${importance}] ${message}`);
}
```

Hãy currying nó!

```
log = _.curry(log);
```

Sau đó `log` hoạt động bình thường:

```
log(new Date(), "DEBUG", "some debug"); // log(a, b, c)
```

…Nhưng cũng hoạt động ở dạng curried:

```
log(new Date())("DEBUG")("some debug"); // log(a)(b)(c)
```

Giờ chúng ta có thể dễ dàng tạo một hàm tiện lợi cho các logs hiện tại:

```
// logNow sẽ là partial của log với đối số đầu tiên được cố định
let logNow = log(new Date());

// sử dụng nó
logNow("INFO", "message"); // [HH:mm] INFO message
```

Giờ `logNow` là `log` với đối số đầu tiên được cố định, nói cách khác "hàm đã áp dụng từng phần" hoặc "partial" để ngắn gọn.

Chúng ta có thể đi xa hơn và tạo một hàm tiện lợi cho các debug logs hiện tại:

```
let debugNow = logNow("DEBUG");

debugNow("message"); // [HH:mm] DEBUG message
```

Vì vậy:

1. Chúng ta không mất gì sau khi currying: `log` vẫn có thể gọi bình thường.
2. Chúng ta có thể dễ dàng tạo các hàm partial chẳng hạn như cho logs hôm nay.

> **Tóm gọn 1 câu:** Currying như "đóng sẵn một phần tem": cố định ngày giờ là có ngay `logNow`, cố định thêm độ ưu tiên là có ngay `debugNow` — không phải gõ lại đống đối số mỗi lần.

## [Implementation currying nâng cao](#advanced-curry-implementation)