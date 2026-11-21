# Chuỗi Promises

> Nguồn: [https://javascript.info/promise-chaining](https://javascript.info/promise-chaining)

<!-- fetched: 2026-09-14 -->

Hãy quay lại vấn đề trong chương [Giới thiệu: callbacks](/callbacks): ta có một chuỗi các tác vụ bất đồng bộ cần chạy nối tiếp — ví dụ, tải script. Làm sao viết mã cho gọn gàng?

Promises cung cấp vài công thức để làm điều đó.

Chương này tìm hiểu về chuỗi promises — tức là nối các bước bất đồng bộ thành một hàng dài, giống chuyền lắp ráp trong nhà máy.

Nó trông như thế này:

```
new Promise(function(resolve, reject) {

  setTimeout(() => resolve(1), 1000); // (*)

}).then(function(result) { // (**)

  alert(result); // 1
  return result * 2;

}).then(function(result) { // (***)

  alert(result); // 2
  return result * 2;

}).then(function(result) {

  alert(result); // 4
  return result * 2;

});
```

Ý tưởng: kết quả được truyền qua chuỗi các handler `.then`, như gói hàng được chuyển tay qua từng trạm.

Luồng ở đây là:

1. Promise ban đầu resolve sau 1 giây `(*)`,
2. Handler `.then` được gọi `(**)`. Nó trả về một giá trị, và giá trị đó trở thành kết quả cho promise mới (resolve với `2`).
3. `then` tiếp theo `(***)` nhận kết quả từ cái trước, xử lý (nhân đôi), rồi truyền tiếp cho handler sau.
4. …và cứ thế.

Kết quả được chuyền tay dọc chuỗi, nên ta thấy chuỗi `alert`: `1` → `2` → `4`.

![](/article/promise-chaining/promise-then-chain.svg)

Toàn bộ mọi thứ chạy được, vì mỗi cuộc gọi `.then` đều trả về một promise mới. Nhờ đó ta có thể gọi `.then` tiếp theo trên nó.

Khi một handler trả về một giá trị, giá trị đó trở thành kết quả của promise. `.then` kế tiếp sẽ được gọi với nó.

**Một lỗi kinh điển của người mới: về mặt kỹ thuật có thể thêm nhiều `.then` vào cùng một promise. Nhưng đây không phải là chaining.**

Ví dụ:

```
let promise = new Promise(function(resolve, reject) {
  setTimeout(() => resolve(1), 1000);
});

promise.then(function(result) {
  alert(result); // 1
  return result * 2;
});

promise.then(function(result) {
  alert(result); // 1
  return result * 2;
});

promise.then(function(result) {
  alert(result); // 1
  return result * 2;
});
```

Ở đây ta chỉ thêm nhiều handler vào cùng một promise. Chúng không chuyền kết quả cho nhau. Mỗi handler xử lý kết quả một cách độc lập.

Hình ảnh dưới đây (so sánh với chaining ở trên):

![](/article/promise-chaining/promise-then-many.svg)

Tất cả `.then` trên cùng một promise đều nhận cùng một kết quả — kết quả của promise đó. Nên trong mã trên, mọi `alert` đều hiển thị `1`.

Trong thực tế, ta hiếm khi cần nhiều handler cho một promise. Chaining được dùng thường xuyên hơn nhiều.

> **Tóm gọn 1 câu:** Chaining là nối `.then` liên tiếp, kết quả chuyền tay từ handler trước sang handler sau.

## [Returning promises](#returning-promises)

Mục này nói về việc trả về promise từ bên trong `.then` — cách để chèn một bước "chờ đợi" vào giữa chuỗi.

Handler trong `.then(handler)` có thể tạo và trả về một promise.

Khi đó, các handler tiếp theo sẽ chờ cho tới khi promise đó settled, rồi mới nhận kết quả. Giống như trạm trung chuyển: gói hàng dừng lại ở đó một chút trước khi đi tiếp.

Ví dụ:

```
new Promise(function(resolve, reject) {

  setTimeout(() => resolve(1), 1000);

}).then(function(result) {

  alert(result); // 1

  return new Promise((resolve, reject) => { // (*)
    setTimeout(() => resolve(result * 2), 1000);
  });

}).then(function(result) { // (**)

  alert(result); // 2

  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(result * 2), 1000);
  });

}).then(function(result) {

  alert(result); // 4

});
```

Ở đây `.then` đầu tiên hiển thị `1` và trả về `new Promise(…)` ở dòng `(*)`. Sau một giây nó resolve, và kết quả (đối số của `resolve`, ở đây là `result * 2`) được truyền đến handler của `.then` thứ hai. Handler đó nằm ở dòng `(**)`, nó hiển thị `2` và làm同じ的事情。

Ở đây `.then` đầu tiên hiển thị `1` và trả về `new Promise(…)` ở dòng `(*)`. Sau một giây nó resolve, và kết quả (đối số của `resolve`, tức `result * 2`) được truyền tới handler của `.then` thứ hai. Handler ở dòng `(**)` hiển thị `2` và làm y hệt chuyện tương tự.

Vì vậy đầu ra giống ví dụ trước: 1 → 2 → 4. Nhưng giờ mỗi lần `alert` cách nhau 1 giây delay.

Trả về promises cho phép ta xây dựng chuỗi các hành động bất đồng bộ — nối các việc "phải chờ" thành một hàng.

> **Tóm gọn 1 câu:** Handler trả về promise thì cả chuỗi chờ promise đó xong mới chạy tiếp.

## [Ví dụ: loadScript](#example-loadscript)

Mục này áp dụng kỹ thuật trên vào ví dụ cụ thể: tải nhiều script lần lượt theo đúng thứ tự.

Ta dùng `loadScript` đã promisified (định nghĩa trong [chương trước](/promise-basics#loadscript)) để tải script từng cái một:

```
loadScript("/article/promise-chaining/one.js")
  .then(function(script) {
    return loadScript("/article/promise-chaining/two.js");
  })
  .then(function(script) {
    return loadScript("/article/promise-chaining/three.js");
  })
  .then(function(script) {
    // sử dụng các hàm được khai báo trong scripts
    // để cho thấy rằng chúng thực sự đã được tải
    one();
    two();
    three();
  });
```

Mã này có thể được viết ngắn gọn hơn một chút với arrow functions:

```
loadScript("/article/promise-chaining/one.js")
  .then(script => loadScript("/article/promise-chaining/two.js"))
  .then(script => loadScript("/article/promise-chaining/three.js"))
  .then(script => {
    // scripts đã được tải, chúng ta có thể sử dụng các hàm được khai báo ở đó
    one();
    two();
    three();
  });
```

Ở đây mỗi cuộc gọi `loadScript` trả về một promise, và `.then` tiếp theo chạy khi nó resolve. Sau đó nó khởi động việc tải script kế tiếp. Vậy là scripts được tải nối tiếp nhau.

Ta có thể thêm nhiều hành động bất đồng bộ nữa vào chuỗi. Chú ý: mã vẫn "phẳng" — nó phát triển xuống dưới, không sang phải. Không có "tháp thảm họa".

Về mặt kỹ thuật, ta có thể viết `.then` lồng trực tiếp vào mỗi `loadScript`:

```
loadScript("/article/promise-chaining/one.js").then(script1 => {
  loadScript("/article/promise-chaining/two.js").then(script2 => {
    loadScript("/article/promise-chaining/three.js").then(script3 => {
      // hàm này có quyền truy cập vào các biến script1, script2 và script3
      one();
      two();
      three();
    });
  });
});
```

Mã này làm cùng một việc: tải 3 scripts theo thứ tự. Nhưng nó "phát triển sang phải". Ta lại gặp đúng vấn đề của callbacks — đống lồng nhau khó đọc.

Người mới dùng promises đôi khi chưa biết chaining nên viết kiểu này. Nhìn chung, chaining được ưa chuộng hơn.

Thỉnh thoảng viết `.then` lồng trực tiếp cũng ổn, vì hàm lồng nhau có quyền truy cập phạm vi bên ngoài. Trong ví dụ trên, callback lồng sâu nhất nhìn thấy cả `script1`, `script2`, `script3`. Nhưng đó là ngoại lệ, không phải quy tắc.

Thenables

Nói chính xác hơn: handler không nhất thiết trả về đúng promise, mà có thể trả về "thenable" — bất kỳ đối tượng nào có phương thức `.then`. Nó sẽ được đối xử như promise. Ví dụ đời thường: vé tàu paper hay vé điện tử, miễn là "có mã vé" thì đều được quét.

Ý tưởng: thư viện bên thứ ba có thể tự làm các đối tượng "tương thích promise". Chúng có thể có thêm phương thức riêng, nhưng vẫn dùng được trong chuỗi native, vì có `.then`.

Đây là ví dụ về thenable:

```
class Thenable {
  constructor(num) {
    this.num = num;
  }
  then(resolve, reject) {
    alert(resolve); // function() { native code }
    // resolve với this.num*2 sau 1 giây
    setTimeout(() => resolve(this.num * 2), 1000); // (**)
  }
}

new Promise(resolve => resolve(1))
  .then(result => {
    return new Thenable(result); // (*)
  })
  .then(alert); // hiển thị 2 sau 1000ms
```

JavaScript kiểm tra đối tượng được trả về bởi handler `.then` ở dòng `(*)`: nếu nó có một phương thức có thể gọi được tên là `then`, thì nó gọi phương thức đó cung cấp các hàm native `resolve`, `reject` như các đối số (tương tự như executor) và chờ cho đến khi một trong số chúng được gọi. Trong ví dụ ở trên `resolve(2)` được gọi sau 1 giây `(**)`. Sau đó kết quả được truyền tiếp xuống chuỗi.

JavaScript kiểm tra đối tượng trả về từ handler `.then` ở dòng `(*)`: nếu nó có một phương thức gọi được tên là `then`, JavaScript sẽ gọi phương thức đó, đưa vào các hàm native `resolve`, `reject` làm đối số (giống executor), rồi chờ tới khi một trong hai được gọi. Trong ví dụ trên, `resolve(2)` được gọi sau 1 giây `(**)`. Sau đó kết quả được chuyền tiếp xuống chuỗi.

Tính năng này cho phép tích hợp đối tượng tùy chỉnh vào chuỗi promises, không cần kế thừa từ `Promise`.

> **Tóm gọn 1 câu:** Handler trả về promise (hoặc thenable) thì chuỗi tự động chờ nó xong mới chạy tiếp.

## [Ví dụ lớn hơn: fetch](#bigger-example-fetch)

Mục này dùng một ví dụ đời thực hơn: gọi mạng với `fetch`, việc mà promises hay được dùng nhất ở frontend.

Ta dùng phương thức [fetch](/fetch) để tải thông tin user từ máy chủ. Nó có nhiều tham số tùy chọn (xem [các chương riêng biệt](/fetch)), nhưng cú pháp cơ bản rất đơn giản:

```
let promise = fetch(url);
```

Dòng này gửi một yêu cầu mạng tới `url` và trả về một promise. Promise resolve với đối tượng `response` khi máy chủ phản hồi các header, nhưng *trước khi toàn bộ nội dung tải xong*. Nghĩa là: thùng hàng vừa tới cổng, chưa mở nắp.

Để đọc nội dung đầy đủ, gọi `response.text()`. Nó trả về một promise, resolve khi toàn bộ văn bản tải xong, với chính văn bản đó làm kết quả.

Mã dưới đây gọi `user.json` và tải nội dung của nó:

```
fetch('/article/promise-chaining/user.json')
  // .then bên dưới chạy khi máy chủ từ xa phản hồi
  .then(function(response) {
    // response.text() trả về một promise mới resolve với văn bản phản hồi đầy đủ
    // khi nó tải xong
    return response.text();
  })
  .then(function(text) {
    // ...và đây là nội dung của file từ xa
    alert(text); // {"name": "iliakan", "isAdmin": true}
  });
```

Đối tượng `response` từ `fetch` cũng có phương thức `response.json()`: đọc dữ liệu từ xa và phân tích thành JSON. Trong trường hợp này nó tiện hơn, nên ta dùng nó.

Ta cũng dùng arrow functions cho gọn:

```
// giống như ở trên, nhưng response.json() phân tích nội dung từ xa dưới dạng JSON
fetch('/article/promise-chaining/user.json')
  .then(response => response.json())
  .then(user => alert(user.name)); // iliakan, đã lấy được tên user
```

Bây giờ hãy làm gì đó với user vừa tải.

Ví dụ, gọi thêm một request tới GitHub, tải profile user và hiển thị avatar:

```
// Thực hiện yêu cầu cho user.json
fetch('/article/promise-chaining/user.json')
  // Tải nó dưới dạng json
  .then(response => response.json())
  // Thực hiện yêu cầu đến GitHub
  .then(user => fetch(`https://api.github.com/users/${user.name}`))
  // Tải response dưới dạng json
  .then(response => response.json())
  // Hiển thị ảnh avatar (githubUser.avatar_url) trong 3 giây (có thể animate nó)
  .then(githubUser => {
    let img = document.createElement('img');
    img.src = githubUser.avatar_url;
    img.className = "promise-avatar-example";
    document.body.append(img);

    setTimeout(() => img.remove(), 3000); // (*)
  });
```

Mã chạy được; xem comments để biết chi tiết. Nhưng có một vấn đề tiềm ẩn — lỗi kinh điển của người mới dùng promises.

Nhìn dòng `(*)`: làm sao để làm gì đó *sau khi* avatar hiển thị xong và bị xóa? Ví dụ, ta muốn hiện biểu mẫu chỉnh sửa user. Hiện tại: không có cách nào.

Để chuỗi có thể mở rộng, ta cần trả về một promise, resolve khi avatar hiển thị xong.

Như thế này:

```
fetch('/article/promise-chaining/user.json')
  .then(response => response.json())
  .then(user => fetch(`https://api.github.com/users/${user.name}`))
  .then(response => response.json())
  .then(githubUser => new Promise(function(resolve, reject) { // (*)
    let img = document.createElement('img');
    img.src = githubUser.avatar_url;
    img.className = "promise-avatar-example";
    document.body.append(img);

    setTimeout(() => {
      img.remove();
      resolve(githubUser); // (**)
    }, 3000);
  }))
  // kích hoạt sau 3 giây
  .then(githubUser => alert(`Hoàn thành hiển thị ${githubUser.name}`));
```

Tức là, handler `.then` ở dòng `(*)` giờ trả về `new Promise`, chỉ settled sau khi `resolve(githubUser)` được gọi trong `setTimeout` `(**)`. `.then` kế tiếp trong chuỗi sẽ chờ điều đó.

Practice tốt: mỗi hành động bất đồng bộ nên trả về một promise. Nhờ đó các hành động sau nó có thể được nối tiếp. Dù bây giờ chưa cần mở rộng chuỗi, sau này có thể cần.

Cuối cùng, ta có thể tách mã thành các hàm tái sử dụng:

```
function loadJson(url) {
  return fetch(url)
    .then(response => response.json());
}

function loadGithubUser(name) {
  return loadJson(`https://api.github.com/users/${name}`);
}

function showAvatar(githubUser) {
  return new Promise(function(resolve, reject) {
    let img = document.createElement('img');
    img.src = githubUser.avatar_url;
    img.className = "promise-avatar-example";
    document.body.append(img);

    setTimeout(() => {
      img.remove();
      resolve(githubUser);
    }, 3000);
  });
}

// Sử dụng chúng:
loadJson('/article/promise-chaining/user.json')
  .then(user => loadGithubUser(user.name))
  .then(showAvatar)
  .then(githubUser => alert(`Hoàn thành hiển thị ${githubUser.name}`));
  // ...
```

## [Tóm tắt](#summary)

Nếu handler `.then` (hoặc `catch/finally`, không quan trọng) trả về một promise, phần còn lại của chuỗi sẽ chờ tới khi nó settled. Khi đó, kết quả (hoặc lỗi) của nó được chuyền tiếp.

Đây là bức tranh đầy đủ:

![](/article/promise-chaining/promise-handler-variants.svg)

> **Tóm gọn 1 câu:** Handler trả về promise thì chuỗi chờ nó settled rồi mới chuyền kết quả đi tiếp.

---

---

## Bài tập

## [Các bài tập](#tasks)

### [Promise: then versus catch](#promise-then-versus-catch)

Câu hỏi: hai fragment mã này có bằng nhau không? Tức là chúng có hành xử giống nhau trong mọi hoàn cảnh, với mọi hàm handler?

```
promise.then(f1).catch(f2);
```

So với:

```
promise.then(f1, f2);
```

lời giải

Câu trả lời ngắn gọn: **không, chúng không bằng nhau**:

Khác biệt nằm ở chỗ: nếu lỗi xảy ra trong `f1`, thì nó được `.catch` xử lý trong đoạn đầu:

```
promise
  .then(f1)
  .catch(f2);
```

…Nhưng không ở đây:

```
promise
  .then(f1, f2);
```

Vì lỗi được truyền dọc theo chuỗi, còn trong đoạn thứ hai không có gì bên dưới `f1`.

Nói nôm na: `.then` chuyền kết quả/lỗi cho `.then/catch` đứng sau nó. Ví dụ đầu có `catch` đứng dưới, ví dụ thứ hai thì không, nên lỗi không được xử lý.

> **Tóm gọn 1 câu:** `.catch` phía sau chuỗi bắt được lỗi từ `f1`, còn `f2` dạng tham số thứ hai thì không.
