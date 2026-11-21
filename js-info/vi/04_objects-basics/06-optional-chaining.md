# Optional chaining '?.'

> Nguồn: [https://javascript.info/optional-chaining](https://javascript.info/optional-chaining)

<!-- fetched: 2026-09-14 -->

Mục này dạy về optional chaining `?.` — một "tấm đệm an toàn" khi bạn truy cập property của object mà không chắc property giữa đường có tồn tại hay không. Thay vì code đổ vỡ, nó lặng lẽ trả về `undefined`.

**Một tính năng mới gần đây**

Đây là tính năng mới được thêm vào ngôn ngữ.
Các trình duyệt cũ có thể cần [polyfills](https://javascript.info/polyfills).

Optional chaining `?.` là cách an toàn để truy cập các property lồng nhau (nested) của object, ngay cả khi một property trung gian không tồn tại.

## [Problem "non-existing property"](#the-non-existing-property-problem)

Mục này mô tả vấn đề mà `?.` sinh ra để giải quyết: đọc property của "cái không có" thì code văng lỗi. Hiểu được vấn đề, bạn sẽ hiểu vì sao `?.` đáng giá.

Nếu bạn mới bắt đầu học JavaScript, có lẽ vấn đề này chưa từng chạm tới bạn, nhưng nó rất phổ biến.

Ví dụ, hãy nói chúng ta có các object `user` lưu thông tin về người dùng.

Hầu hết người dùng có địa chỉ trong property `user.address`, với đường phố ở `user.address.street`, nhưng một số người thì không cung cấp.

Trong trường hợp đó, khi ta cố đọc `user.address.street` mà user tình cờ không có địa chỉ, ta nhận được lỗi:

```
let user = {}; // a user without "address" property

alert(user.address.street); // Error!
```

Đó là kết quả "đúng thiết kế" — JavaScript hoạt động như thế này. Vì `user.address` là `undefined`, việc đọc tiếp `user.address.street` (như mò vào phòng của một căn nhà không tồn tại) sẽ văng lỗi.

Trong nhiều trường hợp thực tế, ta sẽ muốn nhận `undefined` thay vì lỗi (với ý nghĩa "không có đường phố").

…Và một ví dụ khác. Trong web development, ta có thể lấy object tương ứng với một phần tử trang web bằng cách gọi method đặc biệt, như `document.querySelector('.elem')`, và nó trả về `null` khi không có phần tử đó.

```
// document.querySelector('.elem') là null nếu không có element
let html = document.querySelector('.elem').innerHTML; // error nếu nó là null
```

Một lần nữa, nếu element không tồn tại, ta sẽ nhận lỗi khi đọc `.innerHTML` của `null`. Và trong một số trường hợp, việc element vắng mặt là chuyện bình thường — ta muốn tránh lỗi và chấp nhận `html = null` làm kết quả.

Làm thế nào để làm điều đó?

Giải pháp "hiển nhiên" là kiểm tra giá trị bằng `if` hoặc toán tử điều kiện `?`, trước khi đọc property, như thế này:

```
let user = {};

alert(user.address ? user.address.street : undefined);
```

Nó chạy được, không có lỗi… Nhưng khá xấu xí. Như bạn thấy, `"user.address"` xuất hiện hai lần trong code.

Tương tự với `document.querySelector`:

```
let html = document.querySelector('.elem') ? document.querySelector('.elem').innerHTML : null;
```

Ta thấy rằng việc tìm element `document.querySelector('.elem')` thực sự được gọi hai lần. Không tốt.

Với các property lồng sâu hơn, nó còn xấu hơn nữa, vì phải lặp lại nhiều lần.

Ví dụ, hãy lấy `user.address.street.name` theo cách tương tự.

```
let user = {}; // user không có address

alert(user.address ? user.address.street ? user.address.street.name : null : null);
```

Quá tệ — nhìn phát là chóng mặt, nhiều người thậm chí không hiểu nổi code như thế.

Có một cách viết tạm ổn hơn, dùng toán tử `&&`:

```
let user = {}; // user không có address

alert( user.address && user.address.street && user.address.street.name ); // undefined (không error)
```

Viết AND (&&) cho toàn bộ đường dẫn đảm bảo mọi chặng đều tồn tại (nếu không, việc đánh giá dừng lại), nhưng vẫn chưa lý tưởng.

Như bạn thấy, tên các property vẫn bị lặp lại. Trong code trên, `user.address` xuất hiện ba lần.

Đó là lý do optional chaining `?.` được thêm vào ngôn ngữ — để giải quyết vấn đề này một lần cho tất cả!

> **Tóm gọn 1 câu:** Đọc property của cái không tồn tại thì văng lỗi; các cách vá tay (if ternary, `&&`) đều rườm rà và lặp code — đó chính là chỗ `?.` ra trận.

## [Optional chaining](#optional-chaining)

Mục này giới thiệu chính thức nhân vật chính: `?.` hoạt động ra sao và dùng thế nào cho đúng chỗ.

Optional chaining `?.` dừng việc đánh giá nếu giá trị trước `?.` là `undefined` hoặc `null` và trả về `undefined`.

**Sau đó trong bài này, để ngắn gọn, ta sẽ nói một cái gì đó "tồn tại" nếu nó không phải `null` và không phải `undefined`.**

Nói cách khác, `value?.prop`:

- hoạt động như `value.prop`, nếu `value` tồn tại,
- ngược lại (khi `value` là `undefined/null`) nó trả về `undefined`.

Đây là cách an toàn để truy cập `user.address.street` bằng `?.`:

```
let user = {}; // user không có address

alert( user?.address?.street ); // undefined (không error)
```

Code ngắn gọn, sạch sẽ, không có lặp lại nào cả.

Và đây là ví dụ với `document.querySelector`:

```
let html = document.querySelector('.elem')?.innerHTML; // sẽ là undefined, nếu không có element
```

Đọc địa chỉ bằng `user?.address` chạy được ngay cả khi `user` object không tồn tại:

```
let user = null;

alert( user?.address ); // undefined
alert( user?.address.street ); // undefined
```

Xin lưu ý: cú pháp `?.` chỉ làm cho giá trị **ngay trước nó** trở thành tùy chọn (optional), không áp dụng cho những gì phía sau.

Ví dụ, trong `user?.address.street.name`, `?.` cho phép `user` an toàn là `null/undefined` (và trả về `undefined` trong trường hợp đó), nhưng đó chỉ là cho `user`. Các property phía sau vẫn được truy cập theo kiểu thường. Nếu muốn một trong số chúng cũng "tùy chọn", ta phải thay thêm `.` bằng `?.`.

**Không nên lạm dụng optional chaining**

Ta chỉ nên dùng `?.` ở những nơi mà việc "không tồn tại" là chấp nhận được.

Ví dụ, nếu theo logic của code, `user` bắt buộc phải tồn tại, còn `address` là tùy chọn, thì nên viết `user.address?.street`, chứ không phải `user?.address?.street`.

Như vậy, nếu `user` tình cờ là undefined, ta sẽ thấy lỗi lập trình và sửa nó. Ngược lại, nếu lạm dụng `?.`, lỗi lập trình có thể bị "im lặng" ở những chỗ không nên, và trở nên khó debug hơn nhiều. Hãy hình dung `?.` như thuốc giảm đau: uống đúng lúc thì tốt, nhưng uống vô tội vạ thì che giấu bệnh thật.

**Biến trước `?.` phải được khai báo**

Nếu hoàn toàn không có biến `user`, thì `user?.anything` vẫn văng lỗi:

```
// ReferenceError: user is not defined
user?.address;
```

Biến phải được khai báo (ví dụ `let/const/var user` hoặc là tham số của hàm). Optional chaining chỉ hoạt động với các biến đã được khai báo.

> **Tóm gọn 1 câu:** `?.` đọc an toàn property: nếu giá trị trước nó là null/undefined thì trả về `undefined` — nhưng đừng lạm dụng, và biến trước nó phải được khai báo.

## [Short-circuiting](#short-circuiting)

Mục này nói về "tắt điện nhanh" (short-circuit): khi `?.` thấy phía trước không tồn tại, mọi thứ phía sau bị bỏ qua hoàn toàn — kể cả lời gọi hàm.

Như đã nói trước đó, `?.` ngay lập tức dừng ("short-circuit") việc đánh giá nếu phần bên trái không tồn tại.

Vì vậy, nếu có bất kỳ lời gọi hàm hay phép tính nào ở phía bên phải của `?.`, chúng sẽ không được thực hiện.

Ví dụ:

```
let user = null;
let x = 0;

user?.sayHi(x++); // không có "user", vì vậy execution không đạt đến sayHi call và x++

alert(x); // 0, value not incremented
```

> **Tóm gọn 1 câu:** Nếu phần trái của `?.` không tồn tại, toàn bộ phần bên phải (kể cả gọi hàm, tăng biến) bị bỏ qua.

## [Các variants khác: ?.(), ?.[]](#other-variants)

Mục này giới thiệu hai "biến thể" của `?.` ngoài dạng chấm quen thuộc: gọi hàm an toàn `?.()` và truy cập bằng ngoặc vuông `?.[]`.

Optional chaining `?.` không phải là một toán tử, mà là một cấu trúc cú pháp đặc biệt, cũng hoạt động với hàm và dấu ngoặc vuông.

Ví dụ, `?.()` được dùng để gọi một hàm có thể không tồn tại.

Trong code dưới đây, một số người dùng có method `admin`, một số thì không:

```
let userAdmin = {
  admin() {
    alert("Tôi là admin");
  }
};

let userGuest = {};

userAdmin.admin?.(); // Tôi là admin

userGuest.admin?.(); // không có gì xảy ra (không có method như vậy)
```

Ở đây, cả hai dòng đều trước tiên dùng dấu chấm (`userAdmin.admin`) để lấy property `admin`, vì ta giả định `user` object tồn tại nên đọc từ nó là an toàn.

Sau đó `?.()` kiểm tra phần bên trái: nếu hàm `admin` tồn tại, nó chạy (trường hợp `userAdmin`). Ngược lại (với `userGuest`), việc đánh giá dừng lại mà không có lỗi.

Cú pháp `?.[]` cũng hoạt động, khi ta muốn dùng ngoặc vuông `[]` để truy cập property thay vì dấu chấm `.`. Tương tự các trường hợp trước, nó cho phép đọc an toàn property từ một object có thể không tồn tại.

```
let key = "firstName";

let user1 = {
  firstName: "John"
};

let user2 = null;

alert( user1?.[key] ); // John
alert( user2?.[key] ); // undefined
```

Ta cũng có thể dùng `?.` với `delete`:

```
delete user?.name; // delete user.name nếu user tồn tại
```

**Có thể dùng `?.` để đọc và xóa an toàn, nhưng không thể để ghi**

Optional chaining `?.` không có tác dụng ở vế trái của một phép gán.

Ví dụ:

```
let user = null;

user?.name = "John"; // Error, không hoạt động
// vì nó evaluates to: undefined = "John"
```

> **Tóm gọn 1 câu:** Ba dạng `?.`: đọc chấm `obj?.prop`, đọc ngoặc `obj?.[prop]`, gọi hàm `obj.method?.()` — chỉ dùng để đọc/xóa, không gán được.

## [Tổng kết](#summary)

Mục này chốt lại toàn bộ chương trong vài dòng — dùng như "tờ nhớ" khi cần tra nhanh.

Cú pháp optional chaining `?.` có ba dạng:

1. `obj?.prop` – trả về `obj.prop` nếu `obj` tồn tại, ngược lại `undefined`.
2. `obj?.[prop]` – trả về `obj[prop]` nếu `obj` tồn tại, ngược lại `undefined`.
3. `obj.method?.()` – gọi `obj.method()` nếu `obj.method` tồn tại, ngược lại trả về `undefined`.

Như ta thấy, cả ba đều đơn giản, dễ dùng. `?.` kiểm tra phần bên trái có `null/undefined` hay không và cho phép việc đánh giá tiếp tục nếu không phải vậy.

Một chuỗi `?.` cho phép truy cập an toàn các property lồng nhau.

Tuy nhiên, ta nên dùng `?.` cẩn thận, chỉ ở những nơi mà theo logic của code, phần bên trái được phép không tồn tại. Như vậy nó sẽ không che giấu các lỗi lập trình nếu chúng xảy ra.

> **Tóm gọn 1 câu:** `?.` = tấm đệm an toàn khi đọc property lồng nhau: có thì đọc tiếp, không có thì lặng lẽ trả `undefined` — nhớ dùng đúng chỗ, đừng lạm dụng.