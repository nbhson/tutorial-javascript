# Async/await

> Nguồn: [https://javascript.info/async-await](https://javascript.info/async-await)

<!-- fetched: 2026-09-14 -->

Bài này nói về "async/await" — cú pháp giúp bạn làm việc với promise dễ chịu hơn nhiều. Nếu bạn từng thấy `.then` xếp tầng dài loằng ngoằng, đây chính là "liều thuốc". Promise giống phiếu nhận đồ ở tiệm sửa xe: đưa xe đi sửa, nhận phiếu, phiếu sẽ "có giá trị" khi xe xong.

## [Async functions](#async-functions)

Bắt đầu với từ khóa `async`. Đây là "nhãn dán" bạn gắn trước một hàm, như thế này:

```
async function f() {
  return 1;
}
```

Gắn "async" vào hàm chỉ có một nghĩa: hàm đó luôn trả về một promise. Giá trị thường (số, chuỗi…) được gói vào phiếu tự động.

Ví dụ: hàm dưới đây trả về phiếu đã "xong việc" với kết quả là `1`. Thử xem:

```
async function f() {
  return 1;
}

f().then(alert); // 1
```

…Bạn cũng có thể tự trả về một promise sẵn. Kết quả y hệt:

```
async function f() {
  return Promise.resolve(1);
}

f().then(alert); // 1
```

Tóm lại: `async` đảm bảo hàm luôn trả về promise, và tự gói giá trị thường vào promise. Đơn giản vậy thôi — nhưng chưa hết. Còn một từ khóa nữa, `await`, chỉ sống bên trong hàm `async`. Và nó mới là "nhân vật chính".

> **Tóm gọn 1 câu:** Từ khóa `async` biến mọi hàm thành "quầy trả phiếu" — luôn đưa ra một promise, dù bạn return cái gì đi nữa.

## [Await](#await)

Mục này giải thích `await` — cách "đứng chờ" lấy kết quả từ promise. Cú pháp:

```
// chỉ hoạt động bên trong các hàm async
let value = await promise;
```

Từ khóa `await` bảo JavaScript: "đứng chờ cho tới khi phiếu này xong, rồi mới làm tiếp". "Settle" nghĩa là phiếu đã có kết quả cuối — hoặc xong (resolve) hoặc hỏng (reject).

Dưới đây là ví dụ với một promise xong sau 1 giây:

```
async function f() {

  let promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("done!"), 1000)
  });

  let result = await promise; // chờ cho đến khi promise resolve (*)

  alert(result); // "done!"
}

f();
```

Hàm "đứng hình" ở dòng `(*)`. Khi promise xong, nó chạy tiếp và `result` nhận kết quả. Nên mã trên hiển thị "done!" sau một giây.

Cần nói rõ: `await` "đóng băng" hàm cho tới khi promise xong, rồi chạy tiếp với kết quả đó. Nhưng nó không đốt CPU nào cả. Giống như bạn gọi món rồi ngồi thảnh thơi — bếp vẫn nấu, nhân viên phục vụ vẫn chạy bàn, engine JavaScript vẫn xử lý script khác và events trong lúc chờ.

Nó chỉ là cách nhận kết quả promise "mượt" hơn `promise.then`. Đọc và viết cũng dễ hơn hẳn.

Không thể sử dụng `await` trong các hàm thông thường

Nếu chúng ta cố gắng sử dụng `await` trong một hàm không phải async, sẽ có một syntax error:

```
function f() {
  let promise = Promise.resolve(1);
  let result = await promise; // Syntax error
}
```

Chúng ta có thể nhận lỗi này nếu quên gắn `async` trước một hàm. Hãy nhớ: `await` chỉ sống trong hàm `async`.

Để thấy sức mạnh thật sự, hãy lấy ví dụ `showAvatar()` từ chương [Chuỗi Promises](/promise-chaining) và viết lại bằng `async/await`:

1. Thay các cuộc gọi `.then` bằng `await`.
2. Gắn `async` trước hàm để `await` hoạt động.

```
async function showAvatar() {

  // đọc JSON của chúng ta
  let response = await fetch('/article/promise-chaining/user.json');
  let user = await response.json();

  // đọc github user
  let githubResponse = await fetch(`https://api.github.com/users/${user.name}`);
  let githubUser = await githubResponse.json();

  // hiển thị avatar
  let img = document.createElement('img');
  img.src = githubUser.avatar_url;
  img.className = "promise-avatar-example";
  document.body.append(img);

  // chờ 3 giây
  await new Promise((resolve, reject) => setTimeout(resolve, 3000));

  img.remove();

  return githubUser;
}

showAvatar();
```

Sạch và dễ đọc hẳn lên, đúng không? Giống như đi từ đường đông xe sang con ngõ vắng.

> **Tóm gọn 1 câu:** `await` giúp JavaScript "đứng chờ" lấy kết quả promise ngay tại chỗ — chỉ dùng được trong hàm `async`, nhưng không tốn CPU vì engine vẫn chạy việc khác.

Trình duyệt hiện đại cho phép top-level `await` trong modules

Tin vui: trong trình duyệt hiện đại, bạn có thể dùng `await` ngay "trên mặt đất" — tức là ngoài mọi hàm — miễn là đang ở trong một module. Modules sẽ được nói kỹ trong bài [Modules, introduction](/modules-intro).

Ví dụ:

```
// chúng ta giả sử mã này chạy ở top level, bên trong một module
let response = await fetch('/article/promise-chaining/user.json');
let user = await response.json();

console.log(user);
```

Nếu bạn không dùng modules, hoặc phải ôm [các trình duyệt cũ](https://caniuse.com/mdn-javascript_operators_await_top_level), có một "công thức dân gian" phổ biến: bọc code vào một hàm async ẩn danh rồi gọi luôn.

Như thế này:

```
(async () => {
  let response = await fetch('/article/promise-chaining/user.json');
  let user = await response.json();
  ...
})();
```

`await` chấp nhận "thenables"

Giống như `promise.then`, `await` cũng ăn khớp với "thenable" — đối tượng bất kỳ có phương thức `then` gọi được. Ví von thực tế: tiệm nào in "chấp nhận thanh toán MOMO" thì bạn quẹt MOMO được, dù nó không hẳn là ví MOMO chính chủ. Đối tượng của thư viện thứ ba có thể không phải promise, nhưng chỉ cần có `.then` là `await` chịu chơi.

Dưới đây là một lớp `Thenable` demo; `await` chấp nhận các instances của nó:

```
class Thenable {
  constructor(num) {
    this.num = num;
  }
  then(resolve, reject) {
    alert(resolve);
    // resolve với this.num*2 sau 1000ms
    setTimeout(() => resolve(this.num * 2), 1000); // (*)
  }
}

async function f() {
  // chờ 1 giây, sau đó result trở thành 2
  let result = await new Thenable(1);
  alert(result);
}

f();
```

Khi `await` gặp một đối tượng không phải promise nhưng có `.then`, nó gọi phương thức đó và đưa vào hai hàm có sẵn `resolve` và `reject` làm đối số (giống với executor của `Promise` thường). Rồi `await` đứng chờ tới khi một trong hai được gọi (ở ví dụ trên là dòng `(*)`), sau đó chạy tiếp với kết quả.

Async class methods

Để khai báo một async class method, chỉ cần gắn `async` trước nó:

```
class Waiter {
  async wait() {
    return await Promise.resolve(1);
  }
}

new Waiter()
  .wait()
  .then(alert); // 1 (điều này giống như (result => alert(result)))
```

Ý nghĩa không đổi: phương thức luôn trả về promise, và `await` được bật bên trong nó.

> **Tóm gọn 1 câu:** `await` đứng chờ lấy kết quả ngay tại chỗ, chấp nhận cả promise lẫn "thenable", và dùng được trong hàm async lẫn class method async.

## [Xử lý lỗi](#error-handling)

Mục này trả lời câu hỏi quan trọng: nếu promise "hỏng" thì `await` xử lý sao? Nếu promise xong bình thường, `await promise` trả về kết quả. Nếu promise bị reject, `await` ném lỗi — y như có lệnh `throw` ngay tại dòng đó.

Mã này:

```
async function f() {
  await Promise.reject(new Error("Whoops!"));
}
```

…Giống hệt mã này:

```
async function f() {
  throw new Error("Whoops!");
}
```

Trong đời thực, promise có thể hỏng sau một khoảng chờ. Khi đó sẽ có độ trễ trước khi `await` ném lỗi ra.

Và tin tốt là bạn bắt lỗi bằng `try..catch` quen thuộc, y như bắt `throw` thường:

```
async function f() {

  try {
    let response = await fetch('http://no-such-url');
  } catch(err) {
    alert(err); // TypeError: failed to fetch
  }
}

f();
```

Khi có lỗi, chương trình "nhảy" ngay vào khối `catch`. Bạn cũng có thể ôm nhiều dòng vào một `try`:

```
async function f() {

  try {
    let response = await fetch('/no-user-here');
    let user = await response.json();
  } catch(err) {
    // bắt lỗi cả trong fetch và response.json
    alert(err);
  }
}

f();
```

Nếu không có `try..catch` nào, promise do hàm async `f()` tạo ra sẽ rơi vào trạng thái rejected. Bạn có thể gắn `.catch` để xử lý:

```
async function f() {
  let response = await fetch('http://no-such-url');
}

// f() trở thành một promise rejected
f().catch(alert); // TypeError: failed to fetch // (*)
```

Nếu quên thêm `.catch`, bạn sẽ có một lỗi promise "rơi tự do" không ai bắt (thấy được trong console). Có thể bắt các lỗi này qua handler sự kiện toàn cục `unhandledrejection` — mô tả trong chương [Xử lý lỗi với promises](/promise-error-handling).

`async/await` và `promise.then/catch`

Khi dùng `async/await`, bạn hiếm khi cần `.then` — `await` lo phần chờ đợi sẵn. Và bạn dùng `try..catch` thường thay cho `.catch`. Nói chung tiện hơn, dù không phải lúc nào cũng vậy.

Nhưng ở "mặt đất" — ngoài mọi hàm async — bạn không thể dùng `await` (syntax không cho phép). Nên cách làm quen thuộc là gắn `.then/catch` để xử lý kết quả cuối hoặc lỗi tràn ra, như dòng `(*)` ở ví dụ trên.

`async/await` hoạt động tốt với `Promise.all`

Khi cần chờ nhiều promise cùng lúc, hãy gói chúng vào `Promise.all` rồi `await`:

```
// chờ mảng kết quả
let results = await Promise.all([
  fetch(url1),
  fetch(url2),
  ...
]);
```

Khi có lỗi, lỗi được "truyền lên" như thường lệ: từ promise hỏng đến `Promise.all`, rồi thành exception mà bạn bắt được bằng `try..catch` bao ngoài.

> **Tóm gọn 1 câu:** Promise hỏng thì `await` ném lỗi ngay tại chỗ — bắt bằng `try..catch` bên trong, hoặc `.catch` bên ngoài, và ghép cặp ngon với `Promise.all`.

## [Tóm tắt](#summary)

Đây là phần gói lại toàn bộ bài — chốt hai từ khóa để bạn mang về dùng.

Gắn `async` trước một hàm thì có hai tác dụng:

1. Luôn trả về một promise.
2. Cho phép dùng `await` bên trong.

Gắn `await` trước một promise thì JavaScript đứng chờ tới khi promise xong, sau đó:

1. Nếu là lỗi, một exception được ném — như thể `throw error` được gọi ngay tại đó.
2. Nếu không, nó trả về kết quả.

Hai từ khóa ghép lại thành bộ công cụ tuyệt vời để viết mã bất đồng bộ dễ đọc, dễ viết. Giống như đổi từ viết thư chờ trả lời sang gọi điện trực tiếp.

Với `async/await`, bạn hiếm khi cần viết `promise.then/catch` — nhưng đừng quên nền móng vẫn là promises. Đôi khi (ví dụ ở scope ngoài cùng) bạn buộc phải dùng các methods này. Và `Promise.all` rất hữu ích khi chờ nhiều task cùng lúc.

> **Tóm gọn 1 câu:** `async` + `await` = hàm luôn trả promise + đứng chờ lấy kết quả ngay tại chỗ, giúp mã bất đồng bộ đọc như mã chạy tuần tự.

---

---

## Bài tập

## [Các bài tập](#tasks)

### [Viết lại bằng async/await](#rewrite-using-async-await)

Viết lại mã ví dụ từ chương [Chuỗi Promises](/promise-chaining) bằng `async/await` thay cho `.then/catch`:

```
function loadJson(url) {
  return fetch(url)
    .then(response => {
      if (response.status == 200) {
        return response.json();
      } else {
        throw new Error(response.status);
      }
    });
}

loadJson('https://javascript.info/no-such-user.json')
  .catch(alert); // Error: 404
```

lời giải

Đây là cách chuyển "dần dần": mỗi `.then` đổi thành một dòng `await`. Xem các ghi chú dưới mã:

```
async function loadJson(url) { // (1)
  let response = await fetch(url); // (2)

  if (response.status == 200) {
    let json = await response.json(); // (3)
    return json;
  }

  throw new Error(response.status);
}

loadJson('https://javascript.info/no-such-user.json')
  .catch(alert); // Error: 404 (4)
```

Ghi chú:

1. Hàm `loadJson` được gắn `async`.
2. Toàn bộ `.then` bên trong đổi thành `await`.
3. Có thể `return response.json()` luôn mà không cần `await`, như thế này:

   ```
   if (response.status == 200) {
     return response.json(); // (3)
   }
   ```

   Khi đó mã bên ngoài phải `await` phiếu này resolve. Trong ví dụ của ta thì hai cách như nhau.
4. Lỗi ném từ `loadJson` được `.catch` bắt. Ở dòng này không thể viết `await loadJson(…)` — vì ta đang đứng ngoài hàm `async`.

> **Tóm gọn 1 câu:** Bài này luyện "phép dịch" cơ bản: mỗi `.then` thành một dòng `await`, và gắn `async` cho hàm.

### [Viết lại "rethrow" bằng async/await](#rewrite-rethrow-with-async-await)

Dưới đây là ví dụ "rethrow" (ném lỗi đi ném lỗi lại). Hãy viết lại bằng `async/await` thay cho `.then/catch`.

Thêm một việc nữa: bỏ đệ quy, thay bằng một vòng lặp trong `demoGithubUser`. Với `async/await`, việc này dễ như đếm nhịp.

```
class HttpError extends Error {
  constructor(response) {
    super(`${response.status} for ${response.url}`);
    this.name = 'HttpError';
    this.response = response;
  }
}

function loadJson(url) {
  return fetch(url)
    .then(response => {
      if (response.status == 200) {
        return response.json();
      } else {
        throw new HttpError(response);
      }
    });
}

// Hỏi tên user cho đến khi github trả về một user hợp lệ
function demoGithubUser() {
  let name = prompt("Nhập tên?", "iliakan");

  return loadJson(`https://api.github.com/users/${name}`)
    .then(user => {
      alert(`Tên đầy đủ: ${user.name}.`);
      return user;
    })
    .catch(err => {
      if (err instanceof HttpError && err.response.status == 404) {
        alert("Không có user này, vui lòng nhập lại.");
        return demoGithubUser();
      } else {
        throw err;
      }
    });
}

demoGithubUser();
```

lời giải

Không có mẹo gì đặc biệt. Chỉ cần thay `.catch` bằng `try..catch` bên trong `demoGithubUser`, rồi gắn `async/await` chỗ cần thiết:

```
class HttpError extends Error {
  constructor(response) {
    super(`${response.status} for ${response.url}`);
    this.name = 'HttpError';
    this.response = response;
  }
}

async function loadJson(url) {
  let response = await fetch(url);
  if (response.status == 200) {
    return response.json();
  } else {
    throw new HttpError(response);
  }
}

// Hỏi tên user cho đến khi github trả về một user hợp lệ
async function demoGithubUser() {

  let user;
  while(true) {
    let name = prompt("Nhập tên?", "iliakan");

    try {
      user = await loadJson(`https://api.github.com/users/${name}`);
      break; // không có lỗi, thoát khỏi loop
    } catch(err) {
      if (err instanceof HttpError && err.response.status == 404) {
        // loop tiếp tục sau alert
        alert("Không có user này, vui lòng nhập lại.");
      } else {
        // lỗi không xác định, ném lại
        throw err;
      }
    }
  }

  alert(`Tên đầy đủ: ${user.name}.`);
  return user;
}

demoGithubUser();
```

> **Tóm gọn 1 câu:** Vòng lặp `while` + `try..catch` thay thế hoàn hảo cho đệ quy với `.catch` — mỗi lần lỗi 404 thì hỏi lại tên user.

### [Gọi async từ non-async](#call-async-from-non-async)

Ta có một hàm "thường" tên là `f`. Làm sao gọi hàm async `wait()` và dùng được kết quả của nó bên trong `f`?

```
async function wait() {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return 10;
}

function f() {
  // ...bạn nên viết gì ở đây?
  // chúng ta cần gọi async wait() và chờ để nhận 10
  // nhớ rằng, chúng ta không thể sử dụng "await"
}
```

P.S. Bài này về kỹ thuật thì dễ, nhưng câu hỏi lại rất hay gặp ở người mới làm quen async/await.

lời giải

Lúc này thì biết cách mọi thứ chạy bên trong phát huy tác dụng.

Chỉ cần coi cuộc gọi hàm async như một promise, rồi gắn `.then` vào:

```
async function wait() {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return 10;
}

function f() {
  // hiển thị 10 sau 1 giây
  wait().then(result => alert(result));
}

f();
```

> **Tóm gọn 1 câu:** Hàm async vẫn chỉ là promise — ở nơi không dùng được `await`, hãy dùng `.then` như bình thường.

### [Dangerous Promise.all](#dangerous-promise-all)

`Promise.all` là cách tuyệt vời để chạy nhiều việc song song. Nó đặc biệt hợp khi cần gửi nhiều yêu cầu cùng lúc tới nhiều dịch vụ.

Nhưng đằng sau nó có một cái bẫy ẩn. Bài tập này sẽ cho bạn thấy bẫy đó — và cách né.

Giả sử ta có một kết nối tới dịch vụ từ xa, chẳng hạn cơ sở dữ liệu.

Có hai hàm: `connect()` và `disconnect()`.

Khi đã kết nối, ta gửi yêu cầu bằng `database.query(...)` — một hàm async thường trả về kết quả, nhưng đôi khi cũng ném lỗi.

Dưới đây là một bản triển khai đơn giản:

```
let database;

function connect() {
  database = {
    async query(isOk) {
      if (!isOk) throw new Error('Query failed');
    }
  };
}

function disconnect() {
  database = null;
}

// intended usage:
// connect()
// ...
// database.query(true) để mô phỏng một cuộc gọi thành công
// database.query(false) để mô phỏng một cuộc gọi thất bại
// ...
// disconnect()
```

Bây giờ mới tới chuyện.

Ta viết code để kết nối, gửi 3 queries song song (mất lần lượt 100, 200 và 300ms), rồi disconnect:

```
// Helper function để gọi async function `fn` sau `ms` milliseconds
function delay(fn, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => fn().then(resolve, reject), ms);
  });
}

async function run() {
  connect();

  try {
    await Promise.all([
      // 3 jobs song song này mất thời gian khác nhau: 100, 200 và 300 ms
      // chúng ta sử dụng helper `delay` để đạt được hiệu ứng này
      delay(() => database.query(true), 100),
      delay(() => database.query(false), 200),
      delay(() => database.query(false), 300)
    ]);
  } catch(error) {
    console.log('Lỗi đã được xử lý (hay là vậy?)');
  }

  disconnect();
}

run();
```

Hai queries trong số này hỏng, nhưng ta "khôn ngoan" lắm — đã bọc `Promise.all` vào khối `try..catch`.

Vậy mà vô ích! Script này vẫn văng ra một lỗi không ai bắt, ngay trên console!

Tại sao? Và tránh nó bằng cách nào?

lời giải

Cái gốc rễ của chuyện này: `Promise.all` reject ngay khi một promise con hỏng, nhưng nó không hề hủy các promise còn lại. Giống như bảo vệ phát hiện một cửa có trộm rồi gióng chuông — nhưng các cửa khác vẫn cứ mở rộng.

Trong ví dụ ta, query thứ hai hỏng, nên `Promise.all` reject, và khối `try..catch` bắt được lỗi này. Trong lúc đó, các promise khác *không hề hay biết* — chúng vẫn chạy tiếp độc lập. Query thứ ba ném một lỗi riêng của nó sau một lúc nhỏ. Lỗi đó chẳng ai bắt, nên nó hiện lên console.

Chuyện này đặc biệt nguy hiểm ở môi trường server-side như Node.js, nơi một lỗi không được bắt có thể làm crash cả process.

Vậy sửa sao?

Giải pháp lý tưởng là hủy mọi query chưa xong khi một promise hỏng. Cách này chặn đứng mọi lỗi tiềm ẩn.

Nhưng tin buồn: các service calls (như `database.query`) thường nằm trong thư viện thứ ba không hỗ trợ cancellation. Nghĩa là không có cách nào hủy một cuộc gọi đang chạy.

Vậy là ta tự viết một wrapper quanh `Promise.all`, gắn handler `then/catch` riêng cho từng promise để theo dõi: kết quả được gom về, và ngay khi có lỗi thì mọi promise sau bị bỏ qua.

```
function customPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let resultsCount = 0;
    let hasError = false; // chúng ta sẽ đặt nó thành true upon first error

    promises.forEach((promise, index) => {
      promise
        .then(result => {
          if (hasError) return; // bỏ qua promise nếu đã errored
          results[index] = result;
          resultsCount++;
          if (resultsCount === promises.length) {
            resolve(results); // khi tất cả kết quả sẵn sàng - success
          }
        })
        .catch(error => {
          if (hasError) return; // bỏ qua promise nếu đã errored
          hasError = true; // wops, lỗi!
          reject(error); // fail với rejection
        });
    });
  });
}
```

Cách tiếp cận này có cái dở của riêng nó — thường ta không muốn `disconnect()` khi queries vẫn đang chạy dở dang.

Có khi quan trọng là mọi query phải xong hết, nhất là khi một số query thực hiện cập nhật quan trọng.

Vậy nên ta nên chờ cho tới khi tất cả promise settle rồi mới chạy tiếp và disconnect.

Dưới đây là một bản triển khai khác. Nó hoạt động như `Promise.all` — cũng reject với lỗi đầu tiên — nhưng chờ cho tới khi mọi promise settle.

```
function customPromiseAllWait(promises) {
  return new Promise((resolve, reject) => {
    const results = new Array(promises.length);
    let settledCount = 0;
    let firstError = null;

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(result => {
          results[index] = result;
        })
        .catch(error => {
          if (firstError === null) {
            firstError = error;
          }
        })
        .finally(() => {
          settledCount++;
          if (settledCount === promises.length) {
            if (firstError !== null) {
              reject(firstError);
            } else {
              resolve(results);
            }
          }
        });
    });
  });
}
```

Giờ `await customPromiseAllWait(...)` sẽ giữ chương trình đứng chờ cho tới khi mọi query được xử lý xong.

Đây là cách tiếp cận đáng tin hơn, vì nó đảm bảo luồng chạy luôn đoán được.

Cuối cùng, nếu bạn muốn xử lý tất cả lỗi, hãy dùng `Promise.allSettled` hoặc viết một wrapper quanh nó để gom mọi lỗi vào một đối tượng [AggregateError](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError) duy nhất rồi reject với nó.

```
// chờ tất cả promises settle
// trả về kết quả nếu không có lỗi
// throw AggregateError với tất cả lỗi nếu có bất kỳ
function allOrAggregateError(promises) {
  return Promise.allSettled(promises).then(results => {
    const errors = [];
    const values = [];

    results.forEach((res, i) => {
      if (res.status === 'fulfilled') {
        values[i] = res.value;
      } else {
        errors.push(res.reason);
      }
    });

    if (errors.length > 0) {
      throw new AggregateError(errors, 'One or more promises failed');
    }

    return values;
  });
}
```

> **Tóm gọn 1 câu:** `Promise.all` không hủy promise con khi một promise hỏng — hãy tự "canh" từng promise, hoặc chờ tất cả settle rồi mới disconnect.
