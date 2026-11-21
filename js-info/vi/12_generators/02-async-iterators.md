# Iteration bất đồng bộ và Generators

> Nguồn: [https://javascript.info/async-iterators-generators](https://javascript.info/async-iterators-generators)

<!-- fetched: 2026-09-14 -->

Asynchronous iteration cho phép chúng ta đi qua dữ liệu đến từng phần, theo kiểu "có rồi mới lấy tiếp". Ví dụ đời thường: giống như bạn đọc tin nhắn vừa nhận vừa trả lời, chứ không đợi cả hộp thư đầy mới đọc. Khi tải một file lớn qua mạng, dữ liệu về từng chunk một — đây chính là lúc cần nó. Async generators làm việc này càng dễ hơn.

Trước tiên, xem ví dụ đơn giản để quen cú pháp. Sau đó mới đến ví dụ thực tế.

## [Nhắc lại iterables](#recall-iterables)

Mục này ôn lại iterables — nền tảng để hiểu phần async phía sau. Nếu đã vững, bạn vẫn nên lướt nhanh.

Ý tưởng: bạn có một đối tượng, ví dụ `range` như sau:

```
let range = {
  from: 1,
  to: 5
};
```

…Và bạn muốn dùng vòng lặp `for..of` trên nó, như `for(value of range)`, để nhận các giá trị từ `1` đến `5`.

Nói nôm na: bạn muốn "bật công tắc đi bộ từng bước" cho đối tượng — cho phép nó được đi qua giá trị từng cái một.

Muốn vậy, đối tượng cần một phương thức đặc biệt tên `Symbol.iterator`:

- `for..of` gọi phương thức này một lần khi vòng lặp bắt đầu, và nó trả về một đối tượng có phương thức `next`.
- Mỗi vòng lặp, `next()` được gọi để lấy giá trị kế tiếp. Giống như lần lượt rút từng tờ vé số ra từ hộp.
- `next()` trả về `{done: true/false, value:<giá trị vòng lặp>}`, trong đó `done:true` báo hiệu hết vé, dừng lại.

Dưới đây là một implementation cho iterable `range`:

```
let range = {
  from: 1,
  to: 5,

  [Symbol.iterator]() { // được gọi một lần, ở đầu for..of
    return {
      current: this.from,
      last: this.to,

      next() { // được gọi trên mỗi iteration, để nhận giá trị tiếp theo
        if (this.current <= this.last) {
          return { done: false, value: this.current++ };
        } else {
          return { done: true };
        }
      }
    };
  }
};

for(let value of range) {
  alert(value); // 1 sau đó 2, sau đó 3, sau đó 4, sau đó 5
}
```

Nếu chưa rõ, hãy ghé chương [Iterables](/iterable), nó có đầy đủ chi tiết về iterables thông thường.

> **Tóm gọn 1 câu:** Iterable là đối tượng có `Symbol.iterator`, cho phép `for..of` đi qua giá trị từng cái một.

## [Iterables không đồng bộ](#async-iterables)

Mục này trả lời câu hỏi: làm sao khi giá trị "về chậm" (ví dụ qua mạng) thì vẫn đi qua được? Đó là lúc cần async iterable.

Asynchronous iteration cần thiết khi giá trị đến không đồng bộ: sau `setTimeout` hoặc một loại delay khác.

Trường hợp phổ biến nhất: đối tượng phải gọi mạng để lấy giá trị tiếp theo. Ví dụ thực tế sẽ thấy ngay phía dưới.

Để làm một đối tượng thành async iterable:

1. Dùng `Symbol.asyncIterator` thay vì `Symbol.iterator`.
2. Phương thức `next()` trả về một promise (tức là "hứa" sẽ có giá trị tiếp theo sau).
   - Từ khóa `async` lo việc đó. Chỉ cần viết `async next()`.
3. Để đi qua đối tượng như vậy, dùng vòng lặp `for await (let item of iterable)`.
   - Chú ý chữ `await`.

Ví dụ khởi động: tạo một `range` giống hệt trước, nhưng giờ mỗi giá trị về sau 1 giây delay.

Tất cả những gì chúng ta cần làm là thực hiện một vài thay thế trong mã ở trên:

```
let range = {
  from: 1,
  to: 5,

  [Symbol.asyncIterator]() { // (1)
    return {
      current: this.from,
      last: this.to,

      async next() { // (2)

        // lưu ý: chúng ta có thể sử dụng "await" bên trong async next:
        await new Promise(resolve => setTimeout(resolve, 1000)); // (3)

        if (this.current <= this.last) {
          return { done: false, value: this.current++ };
        } else {
          return { done: true };
        }
      }
    };
  }
};

(async () => {

  for await (let value of range) { // (4)
    alert(value); // 1,2,3,4,5
  }

})();
```

Có thể thấy, cấu trúc giống hệt iterator thường:

1. Để đối tượng đi qua được theo kiểu async, nó cần phương thức `Symbol.asyncIterator` `(1)`.
2. Phương thức này trả về đối tượng có `next()`, và `next()` trả về promise `(2)`.
3. `next()` không bắt buộc phải `async`; viết hàm thường trả về promise cũng được. Nhưng `async` cho phép dùng `await`, nên tiện hơn. Ở đây ta chỉ delay 1 giây `(3)`.
4. Để đi qua, dùng `for await(let value of range)` `(4)` — thêm "await" sau "for". Nó gọi `range[Symbol.asyncIterator]()` một lần, rồi gọi `next()` liên tục để lấy giá trị.

So sánh nhanh hai loại trong bảng dưới đây:

|  | Iterators | Async iterators |
| --- | --- | --- |
| Object method để cung cấp iterator | `Symbol.iterator` | `Symbol.asyncIterator` |
| Giá trị trả về của `next()` là | any value | `Promise` |
| để loop, sử dụng | `for..of` | `for await..of` |

> **Cách đọc bảng này:** Mỗi dòng so sánh một điểm giữa iterator thường (cột 2) và async iterator (cột 3). Đọc ngang để thấy chỉ khác nhau ở "có async" ở đó.

Cú pháp spread `...` không hoạt động asynchronous

Tính năng nào yêu cầu iterator thường (synchronous) thì không dùng được với async iterator.

Ví dụ, spread sẽ báo lỗi:

```
alert( [...range] ); // Error, không có Symbol.iterator
```

Điều đó dễ hiểu: spread tìm `Symbol.iterator`, không phải `Symbol.asyncIterator`.

`for..of` cũng vậy: không có `await` thì nó cần `Symbol.iterator`.

> **Tóm gọn 1 câu:** Async iterable = đổi `Symbol.iterator` thành `Symbol.asyncIterator`, `next()` trả promise, và dùng `for await..of`.

## [Nhắc lại generators](#recall-generators)

Mục này ôn generators — công cụ giúp viết mã iteration gọn hơn nhiều. Về sau hầu như luôn dùng generator khi cần tạo iterable.

Hiểu nôm na, generator là "hàm tạo ra (yield) các giá trị". Nó giống máy bán nước: bấm một lần, lấy một lon; bấm tiếp, lấy lon nữa. Chi tiết đầy đủ nằm ở chương [Generators](/generators).

Generators được đánh dấu bằng `function*` (chú ý ngôi sao), dùng `yield` để "phát" giá trị, rồi ta dùng `for..of` để đi qua chúng.

Ví dụ sau tạo chuỗi giá trị từ `start` đến `end`:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

for(let value of generateSequence(1, 5)) {
  alert(value); // 1, sau đó 2, sau đó 3, sau đó 4, sau đó 5
}
```

Như đã biết, để đối tượng đi qua được bằng `for..of`, ta thêm `Symbol.iterator` vào nó.

```
let range = {
  from: 1,
  to: 5,
  [Symbol.iterator]() {
    return <đối tượng với next để làm range iterable>
  }
};
```

Practice phổ biến cho `Symbol.iterator` là trả về một generator. Mã gọn hơn hẳn:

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

for(let value of range) {
  alert(value); // 1, sau đó 2, sau đó 3, sau đó 4, sau đó 5
}
```

Xin xem chương [Generators](/generators) nếu bạn muốn thêm chi tiết.

Trong generator thường, ta không thể dùng `await`. Tất cả giá trị phải đến ngay lập tức, như `for..of` yêu cầu.

Nếu muốn phát giá trị theo kiểu "chờ rồi mới có" — ví dụ từ yêu cầu mạng thì sao?

Async generators chính là lời giải, xem ngay mục sau.

> **Tóm gọn 1 câu:** Generator (`function*` + `yield`) là cách ngắn gọn nhất để tạo iterable.

## [Async generators (cuối cùng)](#async-generators-finally)

Đây là mục chính của bài. Khi cần tạo đối tượng async phát ra chuỗi giá trị, hãy dùng async generator.

Cú pháp đơn giản: thêm `async` trước `function*`. Generator giờ trở nên asynchronous.

Sau đó dùng `for await (...)` để đi qua nó, như thế này:

```
async function* generateSequence(start, end) {

  for (let i = start; i <= end; i++) {

    // Wow, có thể sử dụng await!
    await new Promise(resolve => setTimeout(resolve, 1000));

    yield i;
  }

}

(async () => {

  let generator = generateSequence(1, 5);
  for await (let value of generator) {
    alert(value); // 1, sau đó 2, sau đó 3, sau đó 4, sau đó 5 (với delay giữa)
  }

})();
```

Vì generator là asynchronous, ta có thể dùng `await` bên trong nó: chờ promise, gọi mạng, vân vân.

Under-the-hood difference

Về mặt kỹ thuật, nếu bạn nhớ chi tiết về generators, có một khác biệt nội bộ đáng chú ý.

Với async generator, phương thức `generator.next()` là asynchronous — nó trả về promises.

Generator thường dùng `result = generator.next()` để lấy giá trị. Async generator phải thêm `await`:

```
result = await generator.next(); // result = {value: ..., done: true/false}
```

Đó là lý do async generators hoạt động với `for await...of`.

> **Tóm gọn 1 câu:** Async generator = `async function*`, cho phép `await` bên trong và đi qua bằng `for await..of`.

### [Range iterable không đồng bộ](#async-iterable-range)

Mục này ghép hai mảnh trước lại: dùng async generator làm `Symbol.asyncIterator` cho một đối tượng.

Generator thường có thể dùng làm `Symbol.iterator` để mã ngắn hơn. Tương tự, async generator có thể dùng làm `Symbol.asyncIterator` để đi qua kiểu async.

Ví dụ: cho `range` phát giá trị mỗi giây, bằng cách thay `Symbol.iterator` thường bằng `Symbol.asyncIterator`:

```
let range = {
  from: 1,
  to: 5,

  // dòng này giống như [Symbol.asyncIterator]: async function*() {
  async *[Symbol.asyncIterator]() {
    for(let value = this.from; value <= this.to; value++) {

      // tạo pause giữa các giá trị, chờ đợi điều gì đó
      await new Promise(resolve => setTimeout(resolve, 1000));

      yield value;
    }
  }
};

(async () => {

  for await (let value of range) {
    alert(value); // 1, sau đó 2, sau đó 3, sau đó 4, sau đó 5
  }

})();
```

Bây giờ các giá trị về cách nhau 1 giây.

Xin lưu ý:

Về mặt kỹ thuật, có thể gắn cả `Symbol.iterator` và `Symbol.asyncIterator` vào một đối tượng. Khi đó nó vừa đi qua được bằng `for..of`, vừa bằng `for await..of`.

Trong thực tế, làm vậy khá hiếm và hay gây rối.

> **Tóm gọn 1 câu:** Viết tắt `async *[Symbol.asyncIterator]()` giúp tạo async iterable cực gọn.

## [Ví dụ thực tế: paginated data](#real-life-example-paginated-data)

Mục này cho thấy async generator dùng được ở đời thực, không chỉ trong ví dụ sách giáo khoa.

Nhiều dịch vụ online trả dữ liệu theo trang. Ví dụ, cần danh sách user: một request trả về một số lượng định trước (ví dụ 100 users) — gọi là "một trang", kèm URL tới trang tiếp theo.

Mẫu này rất phổ biến. Không chỉ với user, mà với mọi loại dữ liệu.

Ví dụ, GitHub cho phép lấy commits theo cách phân trang tương tự:

- Ta gọi request tới `fetch` với địa chỉ `https://api.github.com/repos/<repo>/commits`.
- Nó phản hồi bằng JSON gồm 30 commits, kèm liên kết tới trang tiếp theo trong header `Link`.
- Dùng liên kết đó cho request tiếp theo để lấy thêm commits, cứ thế tiếp tục.

Với mã của ta, muốn một cách đơn giản hơn để nhận commits.

Hãy tạo hàm `fetchCommits(repo)` lấy commits giúp ta, tự gọi request khi cần. Nó lo toàn bộ chuyện phân trang; với ta chỉ còn vòng lặp `for await..of` đơn giản.

Vì vậy cách sử dụng sẽ giống như thế này:

```
for await (let commit of fetchCommits("username/repository")) {
  // xử lý commit
}
```

Dưới đây là hàm như vậy, được implement dưới dạng async generator:

```
async function* fetchCommits(repo) {
  let url = `https://api.github.com/repos/${repo}/commits`;

  while (url) {
    const response = await fetch(url, { // (1)
      headers: {'User-Agent': 'Our script'}, // github cần bất kỳ user-agent header nào
    });

    const body = await response.json(); // (2) response là JSON (mảng các commits)

    // (3) URL của trang tiếp theo nằm trong headers, extract nó
    let nextPage = response.headers.get('Link').match(/<(.*?)>; rel="next"/);
    nextPage = nextPage?.[1];

    url = nextPage;

    for(let commit of body) { // (4) yield commits từng cái một, cho đến khi trang kết thúc
      yield commit;
    }
  }
}
```

Giải thích thêm cách nó hoạt động:

1. Ta dùng phương thức [fetch](/fetch) của browser để tải commits.

   - URL ban đầu là `https://api.github.com/repos/<repo>/commits`, và trang tiếp theo nằm trong header `Link` của response.
   - `fetch` cho phép cung cấp authorization và các header khác nếu cần — ở đây GitHub yêu cầu `User-Agent`.
2. Các commits được trả về dưới dạng JSON.
3. Lấy URL trang tiếp theo từ header `Link` của response. Header này có định dạng đặc biệt, nên ta dùng regular expression (tính năng này học ở [Regular expressions](/regular-expressions)).

   - URL trang tiếp theo có thể trông như `https://api.github.com/repositories/93253246/commits?page=2`. GitHub tự tạo nó.
4. Rồi ta yield các commits đã nhận từng cái một. Khi hết trang, vòng `while(url)` chạy tiếp và thực hiện request khác.

Một ví dụ về sử dụng (hiển thị tác giả commits trong console):

```
(async () => {

  let count = 0;

  for await (const commit of fetchCommits('javascript-tutorial/en.javascript.info')) {

    console.log(commit.author.login);

    if (++count == 100) { // hãy dừng ở 100 commits
      break;
    }
  }

})();

// Lưu ý: Nếu bạn đang chạy điều này trong một sandbox bên ngoài, bạn cần dán ở đây hàm fetchCommits được mô tả ở trên
```

Đó chính xác là điều ta muốn.

Cơ chế phân trang bên trong hoàn toàn vô hình với bên ngoài. Với ta, nó chỉ là một async generator trả về commits.

> **Tóm gọn 1 câu:** Async generator gói toàn bộ việc lấy dữ liệu nhiều trang vào một vòng `for await..of` duy nhất.

## [Tóm tắt](#summary)

Iterators và generators thường dùng tốt cho dữ liệu có ngay lập tức.

Khi dữ liệu về "chậm rãi" — có delay — hãy dùng phiên bản async, và `for await..of` thay vì `for..of`.

Khác biệt cú pháp giữa async và regular iterators:

|  | Iterable | Async Iterable |
| --- | --- | --- |
| Method để cung cấp iterator | `Symbol.iterator` | `Symbol.asyncIterator` |
| Giá trị trả về của `next()` là | `{value:…, done: true/false}` | `Promise` resolve đến `{value:…, done: true/false}` |

> **Cách đọc bảng này:** Cột giữa là bản thường, cột phải là bản async. Nhìn ngang một dòng là thấy ngay điểm khác biệt.

Khác biệt cú pháp giữa async và regular generators:

|  | Generators | Async generators |
| --- | --- | --- |
| Declaration | `function*` | `async function*` |
| Giá trị trả về của `next()` là | `{value:…, done: true/false}` | `Promise` resolve đến `{value:…, done: true/false}` |

> **Cách đọc bảng này:** So sánh cách khai báo và kiểu trả về của `next()` giữa generator thường và async generator.

Trong web-development, ta thường gặp streams dữ liệu — dữ liệu chảy đến từng chunk. Ví dụ: tải xuống hoặc tải lên một file lớn.

Ta có thể dùng async generators để xử lý dữ liệu như vậy. Cũng đáng lưu ý: một số environments (ví dụ browsers) có API khác tên là Streams, cung cấp các interfaces đặc biệt để làm việc với streams, để transform dữ liệu và truyền từ stream này sang stream khác (ví dụ tải xuống từ một nơi rồi lập tức gửi tới nơi khác).

> **Tóm gọn 1 câu:** Dữ liệu đến chậm thì dùng async iterators/generators với `for await..of`.
