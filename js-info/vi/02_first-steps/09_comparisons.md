# So sánh

> Nguồn: [https://javascript.info/comparison](https://javascript.info/comparison)

<!-- fetched: 2026-09-14 -->

Mục này trả lời câu hỏi "so sánh 2 cái trong JS thì ra sao" — nghe có vẻ dễ, nhưng JS có mấy cái bẫy đáng yêu (đáng sợ) ở đây.

Chúng ta biết nhiều toán tử so sánh từ toán học.

Trong JavaScript chúng được viết như sau:

- Lớn/hơn bé: `a > b`, `a < b`.
- Lớn hơn hoặc bằng/bé hơn hoặc bằng: `a >= b`, `a <= b`.
- Bằng: `a == b`, xin lưu ý dấu bằng kép `==` có nghĩa là kiểm tra bằng, trong khi dấu bằng đơn `a = b` có nghĩa là một phép gán. Nhầm hai dấu này là lỗi kinh điển — như nhầm "cân xem nặng bao nhiêu ký" với "đặt cân về số 0".
- Không bằng: Trong toán học ký hiệu là `≠`, nhưng trong JavaScript nó được viết là `a != b`.

Trong bài này ta xem JS so sánh thế nào, kể cả mấy trường hợp kỳ quặc. Cuối bài có một công thức ngắn để khỏi dính bẫy.

## [Boolean là kết quả](#boolean-is-the-result)

Mục này nói về thứ mà phép so sánh trả về: chỉ có hai khả năng — đúng hoặc sai.

Tất cả các toán tử so sánh trả về một giá trị boolean:

- `true` – có nghĩa là "có", "đúng" hoặc "sự thật".
- `false` – có nghĩa là "không", "sai" hoặc "không phải sự thật".

Ví dụ:

```
alert( 2 > 1 );  // true (đúng)
alert( 2 == 1 ); // false (sai)
alert( 2 != 1 ); // true (đúng)
```

Kết quả so sánh có thể gán cho một biến như mọi giá trị khác — coi nó như tờ giấy kết quả, cầm được và bỏ túi được:

```
let result = 5 > 4; // gán kết quả của phép so sánh
alert( result ); // true
```

> **Tóm gọn 1 câu:** Mọi phép so sánh đều trả về `true`/`false`, và bạn gán kết quả đó vào biến được như mọi giá trị khác.

## [So sánh chuỗi](#string-comparison)

Mục này giải thích JS so hai chuỗi chữ như thế nào — spoiler: nó so từng ký tự một, như tra từ điển.

Để xem một chuỗi lớn hơn chuỗi khác, JavaScript sử dụng thứ tự được gọi là "từ điển" hoặc "lexicographical".

Nói cách khác, các chuỗi được so sánh từng ký tự.

Ví dụ:

```
alert( 'Z' > 'A' ); // true
alert( 'Glow' > 'Glee' ); // true
alert( 'Bee' > 'Be' ); // true
```

Thuật toán so sánh hai chuỗi đơn giản như trò "oẳn từng chữ":

1. So sánh ký tự đầu tiên của cả hai chuỗi.
2. Nếu ký tự đầu tiên từ chuỗi đầu tiên lớn hơn (hoặc nhỏ hơn) chuỗi kia, thì chuỗi đầu lớn hơn (hoặc nhỏ hơn) chuỗi thứ hai. Dừng ở đây.
3. Ngược lại, nếu ký tự đầu tiên của cả hai chuỗi giống nhau, so sánh ký tự thứ hai theo cách tương tự.
4. Lặp lại cho đến khi hết một trong hai chuỗi.
5. Nếu cả hai chuỗi kết thúc cùng lúc, thì chúng bằng nhau. Ngược lại, chuỗi dài hơn là lớn hơn.

Trong ví dụ đầu tiên ở trên, so sánh `'Z' > 'A'` có kết quả ngay ở bước đầu tiên.

So sánh thứ hai `'Glow'` và `'Glee'` cần nhiều bước hơn vì phải đi từng ký tự:

1. `G` giống như `G`.
2. `l` giống như `l`.
3. `o` lớn hơn `e`. Dừng ở đây. Chuỗi đầu lớn hơn.

Không phải là từ điển thực, nhưng là thứ tự Unicode

Thuật toán trên gần giống cách tra từ điển hay sách điện thoại, nhưng không giống hoàn toàn.

Ví dụ, nó phân biệt chữ hoa/thường. Chữ hoa `"A"` không bằng chữ thường `"a"`. Cái nào lớn hơn? Chữ thường `"a"`. Tại sao? Vì ký tự thường có mã lớn hơn trong bảng mã nội bộ mà JavaScript dùng (Unicode). Coi chữ hoa như "in đậm trang trọng" — nó đứng trước bản thường trong danh bạ. Chi tiết sẽ quay lại trong chương [Strings](/string).

> **Tóm gọn 1 câu:** JS so chuỗi từng ký tự một theo mã Unicode — giống tra từ điển nhưng phân biệt cả chữ hoa/thường, và `"a"` lại lớn hơn `"A"`.

## [So sánh các kiểu khác nhau](#comparison-of-different-types)

Mục này nói về bẫy lớn nhất: so hai "vật" khác loại thì JS tự động đổi cả hai thành số rồi mới so — như đổi cả đô la và yên sang tiền Việt rồi mới tính.

Khi so sánh các giá trị của các kiểu khác nhau, JavaScript chuyển đổi các giá trị thành số.

Ví dụ:

```
alert( '2' > 1 ); // true, chuỗi '2' trở thành số 2
alert( '01' == 1 ); // true, chuỗi '01' trở thành số 1
```

Đối với các giá trị boolean, `true` trở thành `1` và `false` trở thành `0`.

Ví dụ:

```
alert( true == 1 ); // true
alert( false == 0 ); // true
```

Một hậu quả thú vị

Có thể xảy ra tình huống oái oăm này:

- Hai giá trị bằng nhau.
- Nhưng một cái là `true` khi đổi sang boolean, cái kia lại là `false`.

Ví dụ:

```
let a = 0;
alert( Boolean(a) ); // false

let b = "0";
alert( Boolean(b) ); // true

alert(a == b); // true!
```

Từ quan điểm của JavaScript, kết quả này khá bình thường. Phép `==` đổi cả hai về số (nên `"0"` thành `0`), trong khi đổi sang `Boolean` thì dùng bộ quy tắc khác — chuỗi `"0"` rỗng đâu mà "có giá trị" nên là `true`.

> **Tóm gọn 1 câu:** So khác kiểu thì JS đổi hết sang số rồi so — nên `0 == "0"` là true, dù `Boolean(0)` là false còn `Boolean("0")` lại là true.

## [Bằngstrict](#strict-equality)

Mục này giới thiệu "cây đũa phép" chữa bẫy ở trên: toán tử `===` — so bằng mà không tự ý đổi kiểu.

Một phép kiểm tra bằng thường `==` có một vấn đề. Nó không phân biệt được `0` với `false`:

```
alert( 0 == false ); // true
```

Chuỗi rỗng cũng dính chưởng tương tự:

```
alert( '' == false ); // true
```

Điều này xảy ra vì các operand khác kiểu bị `==` đổi hết thành số. Chuỗi rỗng, giống như `false`, trở thành số 0.

Làm sao nếu ta muốn phân biệt `0` với `false`?

**Toán tử bằng strict `===` kiểm tra bằng mà không đổi kiểu.**

Nói cách khác, nếu `a` và `b` khác kiểu, thì `a === b` trả về `false` ngay lập tức — không thèm cố đổi kiểu cho khớp. Như soi hai đồng xu dưới đèn: `==` là "cùng mệnh giá thì tính là nhau", còn `===` là "khác số seri là khác".

Hãy thử:

```
alert( 0 === false ); // false, vì các kiểu khác nhau
```

Cũng có toán tử "không bằng strict" `!==` tương tự như `!=`.

Toán tử strict gõ dài hơn chút xíu, nhưng nó nói rõ điều đang xảy ra và để lại ít chỗ cho lỗi hơn.

> **Tóm gọn 1 câu:** `==` tự đổi kiểu nên `0 == false` là true; `===` không đổi kiểu nên phân biệt được — nên dùng `===` làm mặc định.

## [So sánh với null và undefined](#comparison-with-null-and-undefined)

Mục này là chỗ "quái vật" của bài: `null` và `undefined` hành xử khác thường khi so sánh — đọc kỹ để khỏi mất thời gian debug.

Có một hành vi khó hiểu khi `null` hoặc `undefined` được so sánh với các giá trị khác.

Đối với phép kiểm tra bằng strict `===`
:   Hai giá trị này khác nhau, vì mỗi cái là một kiểu khác nhau.

    ```
    alert( null === undefined ); // false
    ```

Đối với phép kiểm tra không strict `==`
:   Có một quy tắc đặc biệt. Hai cái này là "cặp bài trùng": chúng bằng nhau (theo nghĩa của `==`), nhưng không bằng bất kỳ giá trị nào khác.

    ```
    alert( null == undefined ); // true
    ```

Đối với toán học và các so sánh khác `< > <= >=`
:   `null/undefined` bị đổi thành số: `null` thành `0`, trong khi `undefined` thành `NaN`.

Bây giờ xem mấy điều thú vị xảy ra khi áp các quy tắc này. Và quan trọng hơn: làm sao không dính bẫy.

> **Tóm gọn 1 câu:** `===` nói `null` khác `undefined`, `==` nói chúng bằng nhau, còn so to nhỏ thì `null` thành `0` còn `undefined` thành `NaN`.

### [Kết quả kỳ lạ: null vs 0](#strange-result-null-vs-0)

Phần này chứng minh một kết quả nghe phi logic: `null` vừa không bằng 0, vừa không lớn hơn 0, nhưng lại "lớn hơn hoặc bằng" 0.

Hãy so sánh `null` với số không:

```
alert( null > 0 );  // (1) false
alert( null == 0 ); // (2) false
alert( null >= 0 ); // (3) true
```

Về mặt toán học, điều đó kỳ lạ. Kết quả cuối nói rằng "`null` lớn hơn hoặc bằng không" — vậy ít nhất một trong hai phép so trên phải là true, nhưng cả hai đều false.

Lý do: phép `==` và các phép so `> < >= <=` làm việc khác nhau. Các phép so đổi `null` thành số, coi nó là `0`. Nên (3) `null >= 0` là true và (1) `null > 0` là false.

Mặt khác, phép `==` với `undefined` và `null` được định nghĩa riêng: không đổi kiểu gì cả, chúng chỉ bằng chính nhau. Nên (2) `null == 0` là false.

> **Tóm gọn 1 câu:** `null >= 0` là true nhưng `null == 0` lại false — vì phép so đổi `null` thành `0` còn `==` thì có quy tắc riêng cho cặp null/undefined.

### [Một undefined không thể so sánh](#an-incomparable-undefined)

Phần này về "vị khách khó chiều" `undefined`: so với 0 theo kiểu nào cũng ra false.

Giá trị `undefined` không nên được so sánh với các giá trị khác:

```
alert( undefined > 0 ); // false (1)
alert( undefined < 0 ); // false (2)
alert( undefined == 0 ); // false (3)
```

Tại sao nó "ghét" số 0 tới vậy — so kiểu nào cũng false?

Vì:

- Các phép so `(1)` và `(2)` trả về `false` vì `undefined` bị đổi thành `NaN`, mà `NaN` là con số "không chơi với ai": so với gì nó cũng ra false.
- Phép `==` ở `(3)` trả về `false` vì `undefined` chỉ bằng `null` và chính nó, không bằng bất kỳ giá trị nào khác.

> **Tóm gọn 1 câu:** `undefined` so to nhỏ hay so bằng với 0 đều false — vì nó thành `NaN` khi đổi số, và `==` thì chỉ nhận duy nhất `null`.

### [Tránh vấn đề](#avoid-problems)

Phần này cho bạn "cánh cửa thoát hiểm" — cách dùng so sánh mà không cần nhớ hết mấy case kỳ quặc ở trên.

Tại sao ta phải đi qua các ví dụ này? Có phải nhớ thuộc lòng mọi điểm đặc biệt? Thực ra không — những thứ tinh tế này sẽ dần quen theo thời gian. Nhưng có một cách chắc chắn để khỏi dính bẫy:

- Xử lý mọi phép so có mặt `undefined/null` một cách cẩn trọng, ngoại trừ strict equality `===`.
- Không dùng các phép so `>= > < <=` với biến có thể là `null/undefined`, trừ khi bạn thật sự chắc chắn. Nếu biến có thể mang giá trị này, hãy check riêng trước.

> **Tóm gọn 1 câu:** Mẹo sống sót: chỉ tin `===`, còn khi so to nhỏ với biến có thể là `null/undefined` thì check riêng trước khi so.

## [Tổng kết](#summary)

- Các toán tử so sánh trả về một giá trị boolean.
- Các chuỗi được so sánh từng ký tự theo thứ tự "từ điển".
- Khi các giá trị khác kiểu được so sánh, chúng bị đổi thành số (ngoại trừ phép bằng strict).
- Các giá trị `null` và `undefined` bằng `==` với chính chúng và với nhau, nhưng không bằng bất kỳ giá trị nào khác.
- Hãy cẩn thận khi dùng các phép so như `>` hoặc `<` với biến có thể lúc nào đó là `null/undefined`. Check riêng `null/undefined` là ý tốt.

> **Tóm gọn 1 câu:** Nhớ 4 chữ: boolean, từng ký tự, đổi thành số, và cẩn thận null/undefined — đủ để thoát 90% bẫy so sánh trong JS.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [So sánh](#comparisons)

mức độ quan trọng: 5

Bài tập: đoán trước kết quả rồi mới xem lời giải — mỗi dòng là một câu hỏi nhỏ:

```
5 > 4
"apple" > "pineapple"
"2" > "12"
undefined == null
undefined === null
null == "\n0\n"
null === +"\n0\n"
```

lời giải

```
5 > 4 → true
"apple" > "pineapple" → false
"2" > "12" → true
undefined == null → true
undefined === null → false
null == "\n0\n" → false
null === +"\n0\n" → false
```

Giải thích từng dòng:

1. Hiển nhiên là true.
2. So sánh từng ký tự kiểu từ điển, nên false. `"a"` nhỏ hơn `"p"`.
3. Lần nữa, so từ điển: ký tự đầu `"2"` lớn hơn ký tự đầu `"1"`.
4. `null` và `undefined` chỉ bằng nhau khi dùng `==`.
5. `===` thì nghiêm ngặt — khác kiểu là false ngay.
6. Tương tự `(4)`, `null` chỉ bằng `undefined`.
7. `===` với khác kiểu — false.

> **Tóm gọn 1 câu:** Làm xong 7 dòng này là bạn đã chạm đủ các bẫy của bài: chuỗi, số, và cặp null/undefined.
