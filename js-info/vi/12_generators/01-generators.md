# Generators (Hàm sinh)

> Nguồn: [https://javascript.info/generators](https://javascript.info/generators)

<!-- fetched: 2026-09-14 -->

Hàm bình thường chỉ trả về một giá trị duy nhất — hoặc không trả gì cả.

Generators thì khác: chúng trả về ("yield") nhiều giá trị lần lượt, mỗi lần bạn xin một giá trị. Hãy hình dung một máy bán nước: bạn bỏ tiền, máy nhả một lon, rồi dừng chờ. Bạn bỏ tiền lần nữa, nó nhả lon tiếp. Generators cũng vậy — mỗi lần bạn gọi, nó "yield" ra một giá trị rồi tạm dừng chờ. Cách làm này kết hợp cực kỳ ngon với [iterables](/iterable), giúp tạo streams dữ liệu một cách dễ dàng.

## [Hàm generator](#generator-functions)

Muốn tạo một generator, bạn cần một cú pháp đặc biệt: `function*`, gọi là "generator function".

Nó trông như thế này:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}
```

Generator functions hành xử khác hẳn với các hàm bình thường. Khi bạn gọi hàm này, nó không chạy code ngay. Thay vào đó, nó trả về một đối tượng đặc biệt gọi là "generator object", giống như bạn cầm remote điều khiển — chưa bấm nút thì máy chưa chạy.

Dưới đây, hãy xem:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}

// "generator function" tạo "generator object"
let generator = generateSequence();
alert(generator); // [object Generator]
```

Execution của code hàm chưa bắt đầu:

![](/article/generators/generateSequence-1.svg)

Phương thức chính của generator là `next()`. Mỗi lần gọi `next()`, nó chạy code cho đến khi gặp `yield <value>` gần nhất (nếu bỏ `value`, nó là `undefined`). Sau đó hàm tạm dừng, và `value` được "yield" trả về cho code bên ngoài.

Nói cách khác: `next()` giống như bấm nút trên remote. Bấm một lần, máy chạy đến đoạn `yield` rồi nghỉ. `yield` giống như biển "dừng ở đây" trong code.

Kết quả của `next()` luôn là một đối tượng với hai thuộc tính:

- `value`: giá trị được yield.
- `done`: `true` nếu code hàm đã chạy xong, ngược lại là `false`.

Ví dụ, ta tạo generator và lấy giá trị yield đầu tiên:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}

let generator = generateSequence();

let one = generator.next();

alert(JSON.stringify(one)); // {value: 1, done: false}
```

Đến đây ta mới nhận được giá trị đầu tiên, và execution đang đứng ở dòng thứ hai:

![](/article/generators/generateSequence-2.svg)

Hãy gọi `generator.next()` lần nữa. Nó chạy tiếp code và trả về `yield` kế tiếp:

```
let two = generator.next();

alert(JSON.stringify(two)); // {value: 2, done: false}
```

![](/article/generators/generateSequence-3.svg)

Và nếu gọi lần thứ ba, execution chạm tới `return` — dòng kết thúc hàm:

```
let three = generator.next();

alert(JSON.stringify(three)); // {value: 3, done: true}
```

![](/article/generators/generateSequence-4.svg)

Bây giờ generator đã "xong việc". Bạn biết điều đó qua `done:true`, và xử lý `value:3` như kết quả cuối cùng.

Các lần gọi `generator.next()` sau đó không còn ý nghĩa nữa. Nếu vẫn gọi, chúng trả về cùng một đối tượng: `{done: true}`.

`function* f(…)` hoặc `function *f(…)`?

Cả hai cú pháp đều đúng.

Nhưng thường người ta thích cú pháp đầu tiên hơn. Vì dấu `*` cho biết đây là một generator function — nó mô tả "loại" hàm, không phải tên. Nên nó nên dính với từ khóa `function`.

> **Tóm gọn 1 câu:** Generator function không chạy code ngay khi gọi; mỗi lần gọi `next()` nó chạy đến `yield` gần nhất, nhả giá trị ra rồi tạm dừng.

## [Generators là iterable](#generators-are-iterable)

Chắc bạn cũng đoán ra từ phương thức `next()`: generators là [iterable](/iterable).

Nghĩa là ta có thể dùng `for..of` để lặp qua các giá trị của nó:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}

let generator = generateSequence();

for(let value of generator) {
  alert(value); // 1, sau đó 2
}
```

Trông gọn hơn nhiều so với gọi `.next().value` hoài, đúng không?

…Nhưng chú ý: ví dụ trên chỉ hiện `1`, rồi `2`, và hết. Nó không hiện `3`!

Vì sao? Vì vòng lặp `for..of` bỏ qua giá trị cuối cùng khi `done: true`. Cho nên nếu muốn `for..of` hiện tất cả kết quả, ta phải trả chúng bằng `yield`:

```
function* generateSequence() {
  yield 1;
  yield 2;
  yield 3;
}

let generator = generateSequence();

for(let value of generator) {
  alert(value); // 1, sau đó 2, sau đó 3
}
```

Vì generators là iterable, ta có thể dùng mọi thứ liên quan đến iterable. Ví dụ cú pháp spread `...`:

```
function* generateSequence() {
  yield 1;
  yield 2;
  yield 3;
}

let sequence = [0, ...generateSequence()];

alert(sequence); // 0, 1, 2, 3
```

Trong code trên, `...generateSequence()` biến đối tượng generator thành một mảng các phần tử (đọc thêm về spread trong chương [Rest parameters and spread syntax](/rest-parameters-spread#spread-syntax))

> **Tóm gọn 1 câu:** Generator là iterable, nên `for..of` và spread `...` dùng được ngay — nhưng nhớ rằng `for..of` bỏ qua giá trị của lần `return` cuối.

## [Sử dụng generators cho iterables](#using-generators-for-iterables)

Mục này trả lời câu hỏi: viết iterator thủ công đã thấy là dài dòng, generator giúp gọn nó lại thế nào?

Một thời gian trước, trong chương [Iterables](/iterable) ta đã tạo một đối tượng iterable `range` trả về các giá trị `from..to`.

Đây là mã cũ để nhớ lại:

```
let range = {
  from: 1,
  to: 5,

  // for..of range gọi phương thức này một lần ở đầu tiên
  [Symbol.iterator]() {
    // ...nó trả về đối tượng iterator:
    // từ đây, for..of chỉ làm việc với đối tượng đó, hỏi nó về các giá trị tiếp theo
    return {
      current: this.from,
      last: this.to,

      // next() được gọi trên mỗi iteration bởi vòng lặp for..of
      next() {
        // nó nên trả về giá trị dưới dạng đối tượng {done:.., value :...}
        if (this.current <= this.last) {
          return { done: false, value: this.current++ };
        } else {
          return { done: true };
        }
      }
    };
  }
};

// iteration qua range trả về các số từ range.from đến range.to
alert([...range]); // 1,2,3,4,5
```

Ta có thể dùng một generator function thay cho cả cơ chế trên bằng cách đưa nó vào làm `Symbol.iterator`.

Đây là `range` y hệt, nhưng gọn hơn nhiều:

```
let range = {
  from: 1,
  to: 5,

  *[Symbol.iterator]() { // shorthand cho [Symbol.iterator]: function*()
    for(let value = this.from; value <= this.to; value++) {
      yield value;
    }
  }
};

alert( [...range] ); // 1,2,3,4,5
```

Nó hoạt động vì `range[Symbol.iterator]()` giờ trả về một generator, và các phương thức của generator chính xác là những gì `for..of` mong đợi:

- có phương thức `.next()`
- trả về giá trị dạng `{value: ..., done: true/false}`

Điều đó không phải trùng hợp. Generators được thêm vào JavaScript với mục đích làm iterators cho dễ.

Phiên bản dùng generator ngắn hơn nhiều so với mã iterable gốc của `range`, mà chức năng giữ nguyên.

Generators có thể tạo giá trị mãi mãi

Trong các ví dụ trên ta tạo các chuỗi có giới hạn, nhưng cũng có thể tạo một generator chạy vô hạn. Ví dụ, một chuỗi vô hạn các số pseudo-random.

Riêng loại này thì bắt buộc phải có `break` (hoặc `return`) trong `for..of`. Nếu không, vòng lặp sẽ chạy mãi và treo máy.

> **Tóm gọn 1 câu:** Dùng `*[Symbol.iterator]()` trong object giúp viết iterable ngắn gọn hơn hẳn so với cách thủ công.

## [Composition của generator](#generator-composition)

Mục này nói về cách "gắn" các generators vào nhau — rất tiện khi bạn muốn ghép nhiều chuỗi dữ liệu thành một chuỗi lớn.

Generator composition là một tính năng đặc biệt cho phép "nhúng" các generators vào nhau một cách trong suốt.

Ví dụ, ta có một hàm tạo chuỗi số:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
```

Bây giờ ta muốn tái sử dụng nó để tạo một chuỗi phức tạp hơn:

- trước tiên, các chữ số `0..9` (với character codes 48…57),
- tiếp theo là các chữ cái viết hoa `A..Z` (character codes 65…90)
- tiếp theo là các chữ cái viết thường `a..z` (character codes 97…122)

Ta có thể dùng chuỗi này để tạo passwords bằng cách chọn các ký tự từ nó (có thể thêm ký tự đặc biệt), nhưng trước tiên hãy tạo nó.

Với hàm bình thường, muốn ghép kết quả từ nhiều hàm khác, ta gọi từng hàm, lưu kết quả, rồi ghép ở cuối.

Riêng với generators, có một cú pháp đặc biệt `yield*` để "nhúng" (compose) một generator vào generator khác. Giống như nối ống dẫn nước: nước chảy từ ống nhỏ thẳng ra ống lớn, không cần chum chứa trung gian.

Generator sau khi compose:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) yield i;
}

function* generatePasswordCodes() {

  // 0..9
  yield* generateSequence(48, 57);

  // A..Z
  yield* generateSequence(65, 90);

  // a..z
  yield* generateSequence(97, 122);

}

let str = '';

for(let code of generatePasswordCodes()) {
  str += String.fromCharCode(code);
}

alert(str); // 0..9A..Za..z
```

Directive `yield*` *delegates* execution sang generator khác. Nghĩa là `yield* gen` lặp qua generator `gen` và chuyển tiếp các yields của nó ra bên ngoài một cách trong suốt. Như thể các giá trị được yield bởi generator bên ngoài.

Kết quả giống nhau như nếu chúng ta inlined mã từ các generator lồng nhau:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) yield i;
}

function* generateAlphaNum() {

  // yield* generateSequence(48, 57);
  for (let i = 48; i <= 57; i++) yield i;

  // yield* generateSequence(65, 90);
  for (let i = 65; i <= 90; i++) yield i;

  // yield* generateSequence(97, 122);
  for (let i = 97; i <= 122; i++) yield i;

}

let str = '';

for(let code of generateAlphaNum()) {
  str += String.fromCharCode(code);
}

alert(str); // 0..9A..Za..z
```

Generator composition là cách tự nhiên để nối dòng chảy của generator này vào generator khác. Nó không tốn thêm bộ nhớ để lưu kết quả trung gian.

> **Tóm gọn 1 câu:** `yield*` cho phép một generator "thuê mượn" generator khác và nhả giá trị ra ngoài như của mình, không tốn bộ nhớ trung gian.

## ["yield" là con đường hai chiều](#yield-is-a-two-way-street)

Mục này tiết lộ sức mạnh thật của generators: chúng không chỉ nhả giá trị ra, mà còn có thể nhận giá trị gửi vào.

Cho đến lúc này, generators giống các đối tượng iterable, kèm cú pháp đặc biệt để tạo giá trị. Nhưng thực ra chúng mạnh và linh hoạt hơn nhiều.

Vì `yield` là con đường hai chiều: nó không chỉ trả kết quả ra bên ngoài, mà còn có thể truyền giá trị vào bên trong generator.

Hãy tưởng tượng hai người chơi bóng bàn: người ngoài đánh quả bóng (giá trị) qua lại, generator đánh trả. Để làm vậy, ta gọi `generator.next(arg)` với một đối số. Đối số đó trở thành kết quả của `yield`.

Hãy xem một ví dụ:

```
function* gen() {
  // Gửi câu hỏi đến mã bên ngoài và chờ câu trả lời
  let result = yield "2 + 2 = ?"; // (*)

  alert(result);
}

let generator = gen();

let question = generator.next().value; // <-- yield trả về giá trị

generator.next(4); // --> truyền kết quả vào generator
```

![](/article/generators/genYield2.svg)

1. Cuộc gọi đầu tiên `generator.next()` luôn phải không có đối số (nếu truyền cũng bị bỏ qua). Nó khởi động execution và trả về kết quả của `yield "2+2=?"` đầu tiên. Tại đây generator tạm dừng, đứng yên ở dòng `(*)`.
2. Sau đó, như hình trên, kết quả của `yield` vào biến `question` trong code gọi.
3. Khi gọi `generator.next(4)`, generator chạy tiếp, và `4` đi vào như kết quả: `let result = 4`.

Chú ý: code bên ngoài không nhất thiết phải gọi ngay `next(4)`. Nó có thể chậm trễ. Không sao cả: generator sẽ chờ.

Ví dụ:

```
// tiếp tục generator sau một khoảng thời gian
setTimeout(() => generator.next(4), 1000);
```

Như vậy, khác với hàm bình thường, generator và code gọi có thể trao đổi kết quả qua `next/yield`.

Để rõ hơn, đây là ví dụ khác với nhiều lần gọi hơn:

```
function* gen() {
  let ask1 = yield "2 + 2 = ?";

  alert(ask1); // 4

  let ask2 = yield "3 * 3 = ?"

  alert(ask2); // 9
}

let generator = gen();

alert( generator.next().value ); // "2 + 2 = ?"

alert( generator.next(4).value ); // "3 * 3 = ?"

alert( generator.next(9).done ); // true
```

Bức tranh execution:

![](/article/generators/genYield2-2.svg)

1. `.next()` đầu tiên bắt đầu execution… Nó đạt đến `yield` đầu tiên.
2. Kết quả được trả về cho mã bên ngoài.
3. `.next(4)` thứ hai truyền `4` trở lại generator như kết quả của `yield` đầu tiên, và tiếp tục execution.
4. …Nó đạt đến `yield` thứ hai, mà trở thành kết quả của cuộc gọi generator.
5. `next(9)` thứ ba truyền `9` vào generator như kết quả của `yield` thứ hai và tiếp tục execution đạt đến cuối hàm, vì vậy `done: true`.

Giống như một trò chơi "ping-pong". Mỗi `next(value)` (trừ lần đầu) truyền một giá trị vào generator, giá trị đó trở thành kết quả của `yield` hiện tại, rồi nhận lại kết quả của `yield` tiếp theo.

> **Tóm gọn 1 câu:** `next(arg)` gửi giá trị vào trong generator trở thành kết quả của `yield`, nên hai bên qua lại được như chơi bóng bàn.

## [generator.throw](#generator-throw)

Mục này nói về cách "ném" lỗi vào trong generator từ bên ngoài — hữu ích khi code gọi muốn báo cho generator biết có gì đó sai.

Như đã thấy ở trên, code bên ngoài có thể truyền một giá trị vào generator, làm kết quả của `yield`.

…Nhưng nó cũng có thể ném (throw) một lỗi vào đó. Điều đó tự nhiên, vì lỗi cũng là một loại "kết quả".

Để truyền lỗi vào một `yield`, ta gọi `generator.throw(err)`. Khi đó, `err` được ném ra ngay tại dòng có `yield` đó.

Ví dụ, đây là `yield` của `"2 + 2 = ?"` dẫn đến lỗi:

```
function* gen() {
  try {
    let result = yield "2 + 2 = ?"; // (1)

    alert("Execution không đạt đến đây, vì exception được throw ở trên");
  } catch(e) {
    alert(e); // hiển thị lỗi
  }
}

let generator = gen();

let question = generator.next().value;

generator.throw(new Error("Câu trả lời không được tìm thấy trong cơ sở dữ liệu của tôi")); // (2)
```

Lỗi được ném vào generator ở dòng `(2)` gây ra exception tại dòng `(1)` với `yield`. Trong ví dụ trên, `try..catch` bắt nó và hiển thị.

Nếu ta không bắt, thì giống mọi exception khác, nó "rơi ra" khỏi generator vào code gọi.

Dòng hiện tại của code gọi là dòng với `generator.throw`, đánh dấu `(2)`. Nên ta có thể bắt nó tại đây, như sau:

```
function* generate() {
  let result = yield "2 + 2 = ?"; // Lỗi ở dòng này
}

let generator = generate();

let question = generator.next().value;

try {
  generator.throw(new Error("Câu trả lời không được tìm thấy trong cơ sở dữ liệu của tôi"));
} catch(e) {
  alert(e); // hiển thị lỗi
}
```

Nếu không bắt lỗi ở đó, nó tiếp tục rơi xuống code gọi bên ngoài (nếu có), và nếu vẫn không ai bắt, nó làm chết cả script.

> **Tóm gọn 1 câu:** `generator.throw(err)` ném lỗi vào đúng chỗ `yield` đang dừng — generator có thể tự bắt bằng `try..catch`, không thì lỗi trôi ra ngoài như mọi exception khác.

## [generator.return](#generator-return)

Mục này nói về cách dừng hẳn generator từ bên ngoài, bất kể nó đang chạy đến đâu.

`generator.return(value)` kết thúc execution của generator và trả về `value` đã cho. Giống như bạn bấm nút "tắt nguồn" trên remote: máy dừng ngay, không cần chạy hết.

```
function* gen() {
  yield 1;
  yield 2;
  yield 3;
}

const g = gen();

g.next();        // { value: 1, done: false }
g.return('foo'); // { value: "foo", done: true }
g.next();        // { value: undefined, done: true }
```

Nếu lại dùng `generator.return()` trên một generator đã hoàn thành, nó sẽ trả lại giá trị đó lần nữa ([MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/return)).

Thường ta không dùng nó, vì đa số lúc nào ta cũng muốn nhận đủ các giá trị. Nhưng nó hữu ích khi ta muốn dừng generator theo một điều kiện cụ thể.

> **Tóm gọn 1 câu:** `generator.return(value)` tắt generator ngay lập tức và trả về `value` như kết quả cuối.

## [Tóm tắt](#summary)

Ghép lại những điểm chính của cả bài:

- Generators được tạo bởi generator functions dạng `function* f(…) {…}`.
- Bên trong generators (và chỉ trong đó) tồn tại toán tử `yield`.
- Code bên ngoài và generator có thể trao đổi kết quả qua các lần gọi `next/yield`.

Trong JavaScript hiện đại, generators ít khi được dùng. Nhưng đôi khi chúng rất hữu ích, vì khả năng một hàm trao đổi dữ liệu với code gọi trong lúc đang chạy là khá độc đáo. Và dĩ nhiên, chúng tuyệt để tạo các đối tượng iterable.

Ngoài ra, ở chương kế tiếp ta sẽ học async generators, dùng để đọc streams dữ liệu được tạo không đồng bộ (ví dụ fetch phân trang qua mạng) trong vòng lặp `for await ... of`.

Trong web-programming ta thường làm việc với dữ liệu dạng stream, nên đó là một use case quan trọng khác.

---

---

## Bài tập

## [Các bài tập](#tasks)

### [Generator pseudo-ngẫu nhiên](#pseudo-random-generator)

Có nhiều khu vực cần dữ liệu ngẫu nhiên.

Một trong số đó là testing. Ta có thể cần dữ liệu ngẫu nhiên: text, numbers, v.v. để test cho kỹ.

Trong JavaScript, có thể dùng `Math.random()`. Nhưng nếu có gì đó sai, ta muốn lặp lại test với chính xác cùng dữ liệu.

Để làm vậy, người ta dùng "seeded pseudo-random generators". Chúng nhận một "seed" — giống như một "mật khẩu gieo hạt": cùng hạt giống thì cây lớn lên y hệt lần trước. Cùng seed thì tạo ra cùng chuỗi số, nên toàn bộ flow dễ tái lập lại. Ta chỉ cần nhớ seed.

Một ví dụ về công thức như vậy, tạo ra các giá trị phân bố khá đều:

```
next = previous * 16807 % 2147483647
```

Nếu chúng ta sử dụng `1` làm seed, các giá trị sẽ là:

1. `16807`
2. `282475249`
3. `1622650073`
4. …và cứ thế…

Bài tập: tạo một generator function `pseudoRandom(seed)` nhận `seed` và tạo generator theo công thức này.

Ví dụ sử dụng:

```
let generator = pseudoRandom(1);

alert(generator.next().value); // 16807
alert(generator.next().value); // 282475249
alert(generator.next().value); // 1622650073
```

[Mở sandbox với tests.](https://plnkr.co/edit/CKGufQMDfkwSF7x0?p=preview)

lời giải

```
function* pseudoRandom(seed) {
  let value = seed;

  while(true) {
    value = value * 16807 % 2147483647;
    yield value;
  }

};

let generator = pseudoRandom(1);

alert(generator.next().value); // 16807
alert(generator.next().value); // 282475249
alert(generator.next().value); // 1622650073
```

Chú ý: cùng kết quả có thể đạt được bằng một hàm bình thường, như sau:

```
function pseudoRandom(seed) {
  let value = seed;

  return function() {
    value = value * 16807 % 2147483647;
    return value;
  }
}

let generator = pseudoRandom(1);

alert(generator()); // 16807
alert(generator()); // 282475249
alert(generator()); // 1622650073
```

Cách đó cũng chạy được. Nhưng sau đó ta mất khả năng iterate với `for..of` và dùng generator composition — thứ có thể hữu ích ở nơi khác.

[Mở lời giải với tests trong sandbox.](https://plnkr.co/edit/kO26Hfb7SKYVx0rq?p=preview)
