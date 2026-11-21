# Vòng lặp: while và for

> Nguồn: [https://javascript.info/while-for](https://javascript.info/while-for)

<!-- fetched: 2026-09-14 -->

Đời sống lập trình đầy những việc phải làm đi làm lại.

Ví dụ: in từng món trong danh sách hàng, hay chạy cùng một đoạn mã cho mỗi số từ 1 đến 10.

*Vòng lặp* giống như bạn bảo máy: "hãy làm việc này 10 lần giúp tôi". Bạn viết công việc một lần, máy tự nhắc lại.

Các vòng lặp for…of và for…in

Một thông báo nhỏ cho người đọc nâng cao.

Bài viết này chỉ nói về các vòng lặp cơ bản: `while`, `do..while` và `for(..;..;..)`.

Nếu bạn cần các loại vòng lặp khác, hãy xem:

- Xem [for…in](/object#forin) để lặp qua các thuộc tính của object.
- Xem [for…of](/array#loops) và [iterables](/iterable) để lặp qua arrays và các object có thể lặp.

Nếu không, mời bạn đọc tiếp.

## [Vòng lặp "while"](#the-while-loop)

Mục này nói về `while` — vòng lặp đơn giản nhất. Bạn cần nó để chạy một đoạn mã chừng nào điều kiện còn đúng.

Vòng lặp `while` có cú pháp sau:

```
while (condition) {
  // code
  // gọi là "thân vòng lặp"
}
```

Hãy tưởng tượng `while` như một cổng gác. Cổng hỏi: "condition có đúng không?". Đúng thì cho `code` đi qua. Sai thì đóng cổng, hết việc.

Trong khi `condition` là truthy, `code` từ thân vòng lặp được thực thi.

Ví dụ, vòng lặp dưới đây xuất `i` trong khi `i < 3`:

```
let i = 0;
while (i < 3) { // hiển thị 0, sau đó 1, sau đó 2
  alert( i );
  i++;
}
```

Một lần chạy thân vòng lặp được gọi là *một lần lặp* (iteration). Ví dụ trên chạy ba lần lặp: 0, 1, 2.

Nếu thiếu `i++` thì `i` đứng yên ở 0. Điều kiện `i < 3` mãi đúng. Vòng lặp lặp mãi mãi — gọi là vòng lặp vô hạn. Trên thực tế, trình duyệt có cách dừng các vòng lặp như vậy, còn JavaScript phía server thì ta có thể kill tiến trình.

Bất kỳ biểu thức hay biến nào cũng làm được điều kiện, không chỉ phép so sánh. Lý do: `while` tự đánh giá rồi đổi điều kiện sang boolean.

Ví dụ, cách viết gọn `while (i != 0)` là `while (i)`:

```
let i = 3;
while (i) { // khi i trở thành 0, điều kiện trở thành falsy, và vòng lặp dừng
  alert( i );
  i--;
}
```

Ở đây `i` vừa là điều kiện vừa là bộ đếm. `i` về 0 là "falsy", cổng đóng, vòng lặp dừng.

Dấu ngoặc nhọn không bắt buộc cho thân một dòng

Nếu thân vòng lặp chỉ có một câu lệnh, ta bỏ được dấu ngoặc nhọn `{…}`:

```
let i = 3;
while (i) alert(i--);
```

> **Tóm gọn 1 câu:** `while` kiểm tra điều kiện trước mỗi vòng, điều kiện còn đúng thì thân vòng lặp còn chạy.

## [Vòng lặp "do…while"](#the-do-while-loop)

Mục này nói về `do..while` — biến thể của `while` mà thân vòng lặp luôn chạy ít nhất một lần trước.

Kiểm tra điều kiện có thể được chuyển *bên dưới* thân vòng lặp bằng cú pháp `do..while`:

```
do {
  // thân vòng lặp
} while (condition);
```

Khác biệt nằm ở thứ tự. `do..while` làm việc trước, hỏi sau. Giống như bạn nếm món ăn trước, rồi mới quyết định có ăn tiếp không.

Vòng lặp trước tiên thực thi thân, sau đó kiểm tra điều kiện. Điều kiện còn truthy thì chạy tiếp.

Ví dụ:

```
let i = 0;
do {
  alert( i );
  i++;
} while (i < 3);
```

Dạng này chỉ nên dùng khi bạn muốn thân chạy **ít nhất một lần** bất kể điều kiện. Thông thường vẫn ưu tiên dạng `while(…) {…}`.

> **Tóm gọn 1 câu:** `do..while` chạy thân trước rồi mới kiểm tra điều kiện, nên thân luôn chạy ít nhất một lần.

## [Vòng lặp "for"](#the-for-loop)

Mục này nói về `for` — phức tạp hơn nhưng cũng là vòng lặp dùng nhiều nhất. Nó gom bộ đếm, điều kiện và bước nhảy vào một dòng.

Nó trông như thế này:

```
for (begin; condition; step) {
  // ... thân vòng lặp ...
}
```

Hãy tìm hiểu từng phần bằng ví dụ. Vòng lặp dưới đây chạy `alert(i)` cho `i` từ `0` lên đến (nhưng không bao gồm) `3`:

```
for (let i = 0; i < 3; i++) { // hiển thị 0, sau đó 1, sau đó 2
  alert(i);
}
```

Hãy xem xét câu lệnh `for` từng phần:

| phần |  |  |
| --- | --- | --- |
| begin | `let i = 0` | Thực thi một lần khi vào vòng lặp. |
| condition | `i < 3` | Được kiểm tra trước mỗi lần lặp vòng lặp. Nếu false, vòng lặp dừng. |
| body | `alert(i)` | Chạy liên tục trong khi điều kiện là truthy. |
| step | `i++` | Thực thi sau thân vòng lặp ở mỗi lần lặp. |

> **Cách đọc bảng này:** mỗi dòng là một phần của cú pháp `for(begin; condition; step)`. Cột giữa cho ví dụ cụ thể, cột phải cho biết phần đó chạy khi nào.

Thuật toán vòng lặp tổng quát hoạt động như sau:

```
Chạy begin
→ (nếu condition → chạy body và chạy step)
→ (nếu condition → chạy body và chạy step)
→ (nếu condition → chạy body và chạy step)
→ ...
```

Tức là, `begin` chạy một lần duy nhất. Sau đó lặp đi lặp lại: kiểm tra `condition`, rồi chạy `body` và `step`.

Nếu bạn mới làm quen với vòng lặp, hãy lấy ví dụ này mô phỏng từng bước trên giấy. Viết tay vài lần là hiểu ngay.

Đây chính xác là những gì xảy ra trong trường hợp của chúng ta:

```
// for (let i = 0; i < 3; i++) alert(i)

// chạy begin
let i = 0
// nếu condition → chạy body và chạy step
if (i < 3) { alert(i); i++ }
// nếu condition → chạy body và chạy step
if (i < 3) { alert(i); i++ }
// nếu condition → chạy body và chạy step
if (i < 3) { alert(i); i++ }
// ...dừng, vì bây giờ i == 3
```

Khai báo biến inline

Ở đây biến "bộ đếm" `i` được khai báo ngay trong vòng lặp. Đây gọi là khai báo biến "inline". Biến như vậy chỉ tồn tại trong vòng lặp.

```
for (let i = 0; i < 3; i++) {
  alert(i); // 0, 1, 2
}
alert(i); // lỗi, không có biến như vậy
```

Nghĩa là `i` giống như đồng hồ bấm giờ bạn mượn riêng cho trận đấu này. Hết trận (hết vòng lặp) thì trả lại, không còn dùng được.

Thay vì định nghĩa biến mới, ta có thể dùng biến đã có sẵn:

```
let i = 0;

for (i = 0; i < 3; i++) { // sử dụng biến đã tồn tại
  alert(i); // 0, 1, 2
}

alert(i); // 3, hiển thị, vì được khai báo bên ngoài vòng lặp
```

Lần này `i` khai báo bên ngoài nên vẫn sống sau vòng lặp, và giữ giá trị `3`.

> **Tóm gọn 1 câu:** `for` gom begin–condition–step vào một dòng, begin chạy một lần, còn condition được kiểm tra trước mỗi lần lặp.

### [Bỏ qua các phần](#skipping-parts)

Mục này cho biết bạn có thể lược bớt phần nào của `for`. Hữu ích khi bộ đếm hoặc bước nhảy đã có ở chỗ khác.

Bất kỳ phần nào của `for` cũng có thể bị bỏ qua.

Ví dụ, có thể bỏ `begin` nếu không cần làm gì khi bắt đầu:

Như ở đây:

```
let i = 0; // chúng ta đã có i được khai báo và gán

for (; i < 3; i++) { // không cần "begin"
  alert( i ); // 0, 1, 2
}
```

Cũng có thể xóa luôn phần `step`:

```
let i = 0;

for (; i < 3;) {
  alert( i++ );
}
```

Khi đó vòng lặp giống hệt `while (i < 3)`.

Thực tế, có thể xóa tất cả, tạo ra một vòng lặp vô hạn:

```
for (;;) {
  // lặp lại không giới hạn
}
```

Xin lưu ý: hai dấu chấm phẩy `;` của `for` bắt buộc phải có. Thiếu là lỗi cú pháp ngay.

> **Tóm gọn 1 câu:** mỗi phần của `for` đều bỏ được, nhưng hai dấu chấm phẩy thì luôn phải giữ.
## [Dừng vòng lặp](#breaking-the-loop)

Mục này nói về `break` — lệnh "dừng ngay". Bạn cần nó khi muốn thoát vòng lặp giữa chừng, không đợi điều kiện sai.

Thông thường, vòng lặp thoát khi điều kiện của nó trở thành falsy.

Nhưng ta có thể buộc thoát bất cứ lúc nào bằng chỉ thị đặc biệt `break`. `break` giống như nút dừng khẩn trên máy chạy bộ: đang chạy tốt vẫn bấm được, máy dừng liền.

Ví dụ, vòng lặp dưới đây yêu cầu người dùng nhập một loạt các số, "dừng" khi không có số nào được nhập:

```
let sum = 0;

while (true) {

  let value = +prompt("Nhập một số", '');

  if (!value) break; // (*)

  sum += value;

}
alert( 'Tổng: ' + sum );
```

Chỉ thị `break` kích hoạt ở dòng `(*)` nếu người dùng nhập dòng trống hoặc hủy input. Nó dừng vòng lặp ngay lập tức, chuyển quyền điều khiển đến dòng đầu tiên sau vòng lặp. Cụ thể là `alert`.

Sự kết hợp "vòng lặp vô hạn + `break` khi cần" rất hợp với các tình huống điều kiện phải kiểm tra ở giữa thân vòng lặp, hoặc ở nhiều nơi khác nhau.

> **Tóm gọn 1 câu:** `break` thoát khỏi vòng lặp ngay lập tức, bất kể điều kiện còn đúng hay không.

## [Tiếp tục đến lần lặp tiếp theo](#continue)

Mục này nói về `continue` — "em trai nhẹ nhàng" của `break`. Nó không dừng cả vòng lặp, chỉ bỏ qua lần chạy hiện tại.

Chỉ thị `continue` không dừng toàn bộ vòng lặp. Nó dừng lần lặp hiện tại và buộc vòng lặp bắt đầu một lần lặp mới (nếu điều kiện cho phép).

Hình dung như chế biến một lô trái cây: quả nào hỏng thì bỏ qua quả đó, các quả còn lại vẫn tiếp tục được xử lý.

Vòng lặp dưới đây dùng `continue` để chỉ xuất các giá trị lẻ:

```
for (let i = 0; i < 10; i++) {

  // nếu true, bỏ qua phần còn lại của thân
  if (i % 2 == 0) continue;

  alert(i); // 1, sau đó 3, 5, 7, 9
}
```

Với giá trị chẵn của `i`, `continue` dừng thân và nhảy sang lần lặp tiếp theo (với số tiếp theo). Vì vậy `alert` chỉ chạy với các giá trị lẻ.

continue giúp giảm độ lồng nhau

Một vòng lặp hiển thị các giá trị lẻ có thể trông như thế này:

```
for (let i = 0; i < 10; i++) {

  if (i % 2) {
    alert( i );
  }

}
```

Về mặt kỹ thuật, điều này giống hệt ví dụ trên. Ta hoàn toàn có thể bọc mã trong khối `if` thay vì dùng `continue`.

Nhưng cách đó tạo thêm một mức lồng nhau (lệnh `alert` nằm trong ngoặc nhọn). Nếu mã trong `if` dài vài dòng, khả năng đọc sẽ giảm. `continue` giúp code phẳng và dễ đọc hơn.

Không `break/continue` ở phía bên phải của '?'

Xin lưu ý: các cấu trúc cú pháp không phải biểu thức không dùng được với toán tử tam phân `?`. Cụ thể, `break/continue` không được phép ở đó.

Ví dụ, nếu ta lấy mã này:

```
if (i > 5) {
  alert(i);
} else {
  continue;
}
```

…và viết lại bằng dấu chấm hỏi:

```
(i > 5) ? alert(i) : continue; // continue không được phép ở đây
```

…nó ngừng hoạt động: có lỗi cú pháp.

Đây chỉ là một lý do nữa để không dùng toán tử `?` thay cho `if`.

> **Tóm gọn 1 câu:** `continue` bỏ qua phần còn lại của lần lặp hiện tại và nhảy sang lần lặp kế tiếp.

## [Labels cho break/continue](#labels-for-break-continue)

Mục này nói về labels — cách thoát khỏi nhiều vòng lặp lồng nhau cùng lúc. `break` thường không làm nổi việc này.

Đôi khi ta cần thoát từ nhiều vòng lặp lồng nhau cùng một lúc.

Ví dụ, trong mã dưới đây ta lặp qua `i` và `j`, yêu cầu tọa độ `(i, j)` từ `(0,0)` đến `(2,2)`:

```
for (let i = 0; i < 3; i++) {

  for (let j = 0; j < 3; j++) {

    let input = prompt(`Giá trị tại coords (${i},${j})`, '');

    // nếu chúng ta muốn thoát từ đây đến Done (dưới đây)?
  }
}

alert('Xong!');
```

Ta cần cách dừng cả quá trình nếu người dùng hủy input.

`break` thông thường sau `input` chỉ phá vỡ vòng lặp bên trong. Điều đó không đủ – labels, hãy đến cứu!

*Một label* là một identifier với dấu hai chấm đặt trước một vòng lặp. Giống như bạn dán tên lên cửa từng phòng: muốn thoát khỏi cả tòa nhà thì nhắc tên cửa chính.

```
labelName: for (...) {
  ...
}
```

Câu lệnh `break <labelName>` trong vòng lặp dưới đây thoát ra label:

```
outer: for (let i = 0; i < 3; i++) {

  for (let j = 0; j < 3; j++) {

    let input = prompt(`Giá trị tại coords (${i},${j})`, '');

    // nếu chuỗi trống hoặc bị hủy, thì thoát khỏi cả hai vòng lặp
    if (!input) break outer; // (*)

    // làm gì đó với giá trị...
  }
}

alert('Xong!');
```

Trong mã trên, `break outer` tìm lên label tên `outer` và thoát khỏi vòng lặp đó.

Quyền điều khiển đi thẳng từ `(*)` đến `alert('Xong!')`.

Ta cũng có thể đặt label sang một dòng riêng:

```
outer:
for (let i = 0; i < 3; i++) { ... }
```

Chỉ thị `continue` cũng dùng được với label. Khi đó mã nhảy sang lần lặp tiếp theo của vòng lặp được gắn nhãn.

Labels không cho phép "nhảy" khắp nơi

Labels không cho phép ta nhảy đến một chỗ tùy ý trong mã.

Ví dụ, không thể làm điều này:

```
break label; // nhảy đến label bên dưới (không hoạt động)

label: for (...)
```

Chỉ thị `break` phải nằm trong một khối mã. Về mặt kỹ thuật, khối mã được gắn nhãn nào cũng được, ví dụ:

```
label: {
  // ...
  break label; // hoạt động
  // ...
}
```

…Mặc dù 99.9% thời gian `break` được dùng bên trong các vòng lặp, như các ví dụ ở trên.

`continue` chỉ dùng được từ bên trong một vòng lặp.

> **Tóm gọn 1 câu:** label là tên dán trước vòng lặp, giúp `break/continue` thoát hoặc nhảy đúng vòng lặp ngoài thay vì vòng trong cùng.

## [Tổng kết](#summary)

Mục này chốt lại toàn bộ kiến thức về vòng lặp để bạn dễ ôn lại.

Chúng ta đã bao quát 3 loại vòng lặp:

- `while` – Điều kiện được kiểm tra trước mỗi lần lặp.
- `do..while` – Điều kiện được kiểm tra sau mỗi lần lặp.
- `for (;;)` – Điều kiện được kiểm tra trước mỗi lần lặp, các cài đặt bổ sung có sẵn.

Để tạo một vòng lặp "vô hạn", thường dùng cấu trúc `while(true)`. Vòng lặp như vậy, giống mọi vòng lặp khác, có thể dừng bằng chỉ thị `break`.

Nếu không muốn làm gì trong lần lặp hiện tại và muốn sang lần tiếp theo, hãy dùng chỉ thị `continue`.

`break/continue` hỗ trợ labels đặt trước vòng lặp. Label là cách duy nhất để `break/continue` thoát khỏi vòng lặp lồng nhau và đi ra vòng lặp ngoài.

> **Tóm gọn 1 câu:** chọn `while`/`do..while`/`for` tùy nơi kiểm tra điều kiện, và dùng `break`, `continue` cùng labels để điều khiển dòng chảy vòng lặp.

---

---

## Các bài tập

## [Các bài tập](#tasks)
### [Giá trị vòng lặp cuối cùng](#last-loop-value)

mức độ quan trọng: 3

Giá trị cuối cùng được alert bởi mã này là gì? Tại sao?

```
let i = 3;

while (i) {
  alert( i-- );
}
```

lời giải

Câu trả lời: `1`.

```
let i = 3;

while (i) {
  alert( i-- );
}
```

Mỗi lần lặp giảm `i` đi `1`. Kiểm tra `while(i)` dừng vòng lặp khi `i = 0`.

Vì thế các bước của vòng lặp tạo thành dãy sau ("loop unrolled"):

```
let i = 3;

alert(i--); // hiển thị 3, giảm i xuống 2

alert(i--) // hiển thị 2, giảm i xuống 1

alert(i--) // hiển thị 1, giảm i xuống 0

// dừng, kiểm tra while(i) dừng vòng lặp
```

Giá trị cuối cùng được alert là `1`, vì `0` là falsy nên vòng lặp dừng trước khi alert nó.

> **Tóm gọn 1 câu:** vòng lặp alert từ 3 xuống 1 rồi dừng ở 0, nên giá trị cuối cùng là `1`.

### [Vòng lặp while hiển thị những giá trị nào?](#which-values-does-the-while-loop-show)

mức độ quan trọng: 4

Với mỗi lần lặp, ghi lại giá trị mà nó xuất ra, rồi so sánh với lời giải.

Cả hai vòng lặp `alert` các giá trị giống nhau, hay không?

1. Dạng prefix `++i`:

   ```
   let i = 0;
   while (++i < 5) alert( i );
   ```
2. Dạng postfix `i++`

   ```
   let i = 0;
   while (i++ < 5) alert( i );
   ```

lời giải

Bài tập này cho thấy dạng postfix/prefix có thể cho kết quả khác nhau khi dùng trong phép so sánh.

1. **Từ 1 đến 4**

   ```
   let i = 0;
   while (++i < 5) alert( i );
   ```

   Giá trị đầu tiên là `i = 1`, vì `++i` tăng `i` trước rồi mới trả về giá trị mới. Phép so sánh đầu là `1 < 5`, và `alert` hiển thị `1`.

   Sau đó là `2, 3, 4…` – các giá trị lần lượt xuất hiện. Phép so sánh luôn dùng giá trị đã tăng, vì `++` đứng trước biến.

   Cuối cùng, `i = 4` được tăng lên `5`, phép so sánh `while(5 < 5)` thất bại, vòng lặp dừng. Vậy `5` không được hiển thị.

2. **Từ 1 đến 5**

   ```
   let i = 0;
   while (i++ < 5) alert( i );
   ```

   Giá trị đầu tiên vẫn là `i = 1`. Dạng postfix `i++` tăng `i` rồi trả về *giá trị cũ*, nên phép so sánh `i++ < 5` dùng `i = 0` (khác với `++i < 5`).

   Nhưng lệnh `alert` là câu lệnh riêng, chạy sau khi tăng và so sánh. Nên nó nhận giá trị `i = 1` hiện tại.

   Sau đó là `2, 3, 4…`

   Dừng lại ở `i = 4`. Dạng prefix `++i` sẽ tăng lên rồi dùng `5` để so sánh. Nhưng đây là dạng postfix `i++`: nó tăng `i` lên `5` nhưng trả về giá trị cũ. Phép so sánh thực tế là `while(4 < 5)` – true, và điều khiển chuyển sang `alert`.

   Giá trị `i = 5` là giá trị cuối, vì bước sau đó `while(5 < 5)` là false.

> **Tóm gọn 1 câu:** prefix `++i` cho 1 đến 4, postfix `i++` cho 1 đến 5 — vì postfix so sánh bằng giá trị cũ.

### [Vòng lặp "for" hiển thị những giá trị nào?](#which-values-get-shown-by-the-for-loop)

mức độ quan trọng: 4

Với mỗi vòng lặp, ghi lại giá trị mà nó sẽ hiển thị. Sau đó so sánh với câu trả lời.

Cả hai vòng lặp `alert` các giá trị giống nhau hay không?

1. Dạng postfix:

   ```
   for (let i = 0; i < 5; i++) alert( i );
   ```
2. Dạng prefix:

   ```
   for (let i = 0; i < 5; ++i) alert( i );
   ```

lời giải

**Câu trả lời: từ `0` đến `4` trong cả hai trường hợp.**

```
for (let i = 0; i < 5; ++i) alert( i );

for (let i = 0; i < 5; i++) alert( i );
```

Điều đó dễ suy ra từ thuật toán của `for`:

1. Thực thi một lần `i = 0` trước mọi thứ (begin).
2. Kiểm tra điều kiện `i < 5`
3. Nếu `true` – thực thi thân vòng lặp `alert(i)`, rồi mới `i++`

Phép tăng `i++` tách rời khỏi kiểm tra điều kiện (2). Nó chỉ là một câu lệnh khác.

Giá trị trả về của phép tăng không được dùng ở đây, nên `i++` và `++i` cho kết quả như nhau.

> **Tóm gọn 1 câu:** trong `for`, bước tăng đứng riêng nên prefix hay postfix đều cho 0 đến 4.

### [Xuất các số chẵn trong vòng lặp](#output-even-numbers-in-the-loop)

mức độ quan trọng: 5

Dùng vòng lặp `for` để xuất các số chẵn từ `2` đến `10`.

[Chạy demo](#)

lời giải

```
for (let i = 2; i <= 10; i++) {
  if (i % 2 == 0) {
    alert( i );
  }
}
```

Ta dùng toán tử "modulo" `%` để lấy phần dư và kiểm tra tính chẵn. `%` giống như phép chia dư bạn học tiểu học: `10 % 2` dư `0` nghĩa là 10 chia hết cho 2.

> **Tóm gọn 1 câu:** duyệt từ 2 đến 10 và chỉ alert những số có `i % 2 == 0`.

### [Thay thế "for" bằng "while"](#replace-for-with-while)

mức độ quan trọng: 5

Viết lại mã, đổi vòng lặp `for` thành `while` mà không đổi hành vi (output phải giữ nguyên).

```
for (let i = 0; i < 3; i++) {
  alert( `số ${i}!` );
}
```

lời giải

```
let i = 0;
while (i < 3) {
  alert( `số ${i}!` );
  i++;
}
```

Trick nhỏ: đưa phần begin (`let i = 0`) ra trước, phần step (`i++`) xuống cuối thân vòng lặp.

> **Tóm gọn 1 câu:** chuyển begin ra ngoài, step xuống cuối thân, là `for` biến thành `while` y hệt hành vi.

### [Lặp lại cho đến khi input đúng](#repeat-until-the-input-is-correct)

mức độ quan trọng: 5

Viết một vòng lặp yêu cầu nhập một số lớn hơn `100`. Nếu người truy cập nhập số khác – yêu cầu nhập lại.

Vòng lặp phải hỏi cho đến khi người truy cập nhập số lớn hơn `100`, hoặc hủy input/nhập dòng trống.

Ta có thể giả sử người truy cập chỉ nhập số. Không cần xử lý riêng input không phải số trong bài này.

[Chạy demo](#)

lời giải

```
let num;

do {
  num = prompt("Nhập một số lớn hơn 100?", 0);
} while (num <= 100 && num);
```

Vòng lặp `do..while` lặp lại trong khi cả hai kiểm tra đều truthy:

1. Kiểm tra `num <= 100` – tức là giá trị nhập vẫn chưa lớn hơn `100`.
2. Kiểm tra `&& num` là false khi `num` là `null` hoặc chuỗi trống. Khi đó vòng lặp dừng.

P.S. Nếu `num` là `null` thì `num <= 100` là `true`, nên thiếu kiểm tra thứ 2, vòng lặp sẽ không dừng khi người dùng nhấn HỦY. Cả hai kiểm tra đều cần thiết.

> **Tóm gọn 1 câu:** `do..while` hỏi lại liên tục cho đến khi số lớn hơn 100 hoặc người dùng hủy.

### [Xuất các số nguyên tố](#output-prime-numbers)

mức độ quan trọng: 3

Một số nguyên lớn hơn `1` được gọi là [nguyên tố](https://en.wikipedia.org/wiki/Prime_number) nếu nó không chia hết cho bất kỳ thứ gì ngoài `1` và chính nó.

Nói cách khác, `n > 1` là số nguyên tố nếu nó không chia đều cho bất kỳ thứ gì ngoài `1` và `n`.

Ví dụ, `5` là số nguyên tố, vì nó không chia hết cho `2`, `3` và `4`.

**Viết mã hiển thị các số nguyên tố trong khoảng từ `2` đến `n`.**

Với `n = 10`, kết quả sẽ là `2,3,5,7`.

P.S. Mã phải chạy được với mọi `n`, không được hard-code giá trị cố định nào.

lời giải

Có nhiều thuật toán cho bài tập này.

Hãy dùng một vòng lặp lồng nhau:

```
Với mỗi i trong khoảng {
  kiểm tra xem i có ước từ 1..i không
  nếu có => giá trị không phải là số nguyên tố
  nếu không => giá trị là số nguyên tố, hiển thị nó
}
```

Mã sử dụng một label:

```
let n = 10;

nextPrime:
for (let i = 2; i <= n; i++) { // với mỗi i...

  for (let j = 2; j < i; j++) { // tìm ước..
    if (i % j == 0) continue nextPrime; // không phải số nguyên tố, qua i tiếp theo
  }

  alert( i ); // số nguyên tố
}
```

Ý tưởng như dò hàng: xét từng số `i`, thử chia cho mọi `j` nhỏ hơn. Chia hết nghĩa là có ước, `continue nextPrime` bỏ qua số đó.

Còn nhiều không gian để tối ưu. Ví dụ, ta chỉ cần tìm ước từ `2` đến căn bậc hai của `i`. Nhưng muốn thực sự hiệu quả với khoảng lớn, ta cần đổi cách tiếp cận và dựa vào toán học nâng cao cùng các thuật toán phức tạp như [Quadratic sieve](https://en.wikipedia.org/wiki/Quadratic_sieve), [General number field sieve](https://en.wikipedia.org/wiki/General_number_field_sieve) v.v.

> **Tóm gọn 1 câu:** dùng vòng lặp lồng nhau thử chia từng số, kết hợp label `continue nextPrime` để bỏ qua số có ước.
